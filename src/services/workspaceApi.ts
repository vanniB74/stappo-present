export class UnauthorizedError extends Error {
  constructor(message = 'Sessione Google scaduta. Accedi nuovamente.') {
    super(message);
    this.name = 'UnauthorizedError';
  }
}

export interface GmailMessageSummary {
  id: string;
  threadId: string;
  subject: string;
  from: string;
  date: string;
  snippet: string;
  isUnread: boolean;
}

export interface DriveFormFile {
  id: string;
  name: string;
  modifiedTime?: string;
  webViewLink?: string;
}

export interface GoogleFormQuestionItem {
  itemId: string;
  title: string;
  required: boolean;
}

export interface GoogleFormDetails {
  formId: string;
  title: string;
  description?: string;
  responderUri?: string;
  questions: GoogleFormQuestionItem[];
}

export interface GoogleFormResponseItem {
  responseId: string;
  lastSubmittedTime: string;
  respondentEmail?: string;
  answers: { questionId: string; questionTitle: string; value: string }[];
}

async function apiFetch(url: string, accessToken: string, init?: RequestInit) {
  const response = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      ...(init?.headers ?? {}),
    },
  });

  if (response.status === 401) {
    throw new UnauthorizedError();
  }

  if (!response.ok) {
    let detail = `Errore API (${response.status})`;
    try {
      const errJson = await response.json();
      if (errJson?.error?.message) {
        detail = errJson.error.message;
      }
    } catch {
      // Ignore parse error
    }
    throw new Error(detail);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

function encodeBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function encodeRfc2047Subject(subject: string): string {
  const bytes = new TextEncoder().encode(subject);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return `=?UTF-8?B?${btoa(binary)}?=`;
}

export async function listGmailMessages(
  accessToken: string,
  query = ''
): Promise<GmailMessageSummary[]> {
  const params = new URLSearchParams({ maxResults: '8' });
  if (query.trim()) {
    params.set('q', query.trim());
  }

  const listData = await apiFetch(
    `https://gmail.googleapis.com/gmail/v1/users/me/messages?${params.toString()}`,
    accessToken
  );

  const refs: { id: string }[] = listData?.messages ?? [];
  if (refs.length === 0) return [];

  const details = await Promise.all(
    refs.map(async (ref) => {
      const safeId = encodeURIComponent(ref.id);
      const msg = await apiFetch(
        `https://gmail.googleapis.com/gmail/v1/users/me/messages/${safeId}?format=metadata&metadataHeaders=Subject&metadataHeaders=From&metadataHeaders=Date`,
        accessToken
      );

      const headers: { name: string; value: string }[] = msg?.payload?.headers ?? [];
      const getHeader = (name: string) =>
        headers.find((h) => h.name.toLowerCase() === name.toLowerCase())?.value ?? '';

      return {
        id: msg.id as string,
        threadId: (msg.threadId as string) ?? '',
        subject: getHeader('Subject') || '(Senza oggetto)',
        from: getHeader('From') || 'Mittente sconosciuto',
        date: getHeader('Date') || '',
        snippet: (msg.snippet as string) || '',
        isUnread: Array.isArray(msg.labelIds) && msg.labelIds.includes('UNREAD'),
      } satisfies GmailMessageSummary;
    })
  );

  return details;
}

export async function sendGmailMessage(
  accessToken: string,
  to: string,
  subject: string,
  body: string
): Promise<void> {
  const rawEmail = [
    `To: ${to.trim()}`,
    `Subject: ${encodeRfc2047Subject(subject.trim())}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset="UTF-8"',
    '',
    body,
  ].join('\r\n');

  const raw = encodeBase64Url(rawEmail);

  await apiFetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', accessToken, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ raw }),
  });
}

export async function trashGmailMessage(
  accessToken: string,
  messageId: string
): Promise<void> {
  const safeId = encodeURIComponent(messageId.trim());
  await apiFetch(
    `https://gmail.googleapis.com/gmail/v1/users/me/messages/${safeId}/trash`,
    accessToken,
    {
      method: 'POST',
    }
  );
}

export async function listUserForms(accessToken: string): Promise<DriveFormFile[]> {
  const params = new URLSearchParams({
    q: "mimeType='application/vnd.google-apps.form' and trashed=false",
    fields: 'files(id,name,modifiedTime,webViewLink)',
    orderBy: 'modifiedTime desc',
    pageSize: '12',
  });

  const data = await apiFetch(
    `https://www.googleapis.com/drive/v3/files?${params.toString()}`,
    accessToken
  );

  return (data?.files ?? []) as DriveFormFile[];
}

export async function getFormDetails(
  accessToken: string,
  formId: string
): Promise<GoogleFormDetails> {
  const safeFormId = encodeURIComponent(formId.trim());
  const data = await apiFetch(
    `https://forms.googleapis.com/v1/forms/${safeFormId}`,
    accessToken
  );

  const rawItems: Array<{
    itemId?: string;
    title?: string;
    questionItem?: {
      question?: {
        questionId?: string;
        required?: boolean;
      };
    };
  }> = data?.items ?? [];

  const questions: GoogleFormQuestionItem[] = rawItems
    .filter((item) => Boolean(item.questionItem?.question?.questionId))
    .map((item) => ({
      itemId: item.questionItem?.question?.questionId ?? item.itemId ?? '',
      title: item.title ?? 'Domanda senza titolo',
      required: Boolean(item.questionItem?.question?.required),
    }));

  return {
    formId: data.formId as string,
    title: data?.info?.title ?? 'Modulo senza titolo',
    description: data?.info?.description,
    responderUri: data?.responderUri,
    questions,
  };
}

export async function getFormResponses(
  accessToken: string,
  formId: string,
  questions: GoogleFormQuestionItem[]
): Promise<GoogleFormResponseItem[]> {
  const safeFormId = encodeURIComponent(formId.trim());
  const data = await apiFetch(
    `https://forms.googleapis.com/v1/forms/${safeFormId}/responses`,
    accessToken
  );

  const questionMap = new Map<string, string>();
  for (const q of questions) {
    questionMap.set(q.itemId, q.title);
  }

  const rawResponses: Array<{
    responseId?: string;
    lastSubmittedTime?: string;
    respondentEmail?: string;
    answers?: Record<
      string,
      {
        questionId?: string;
        textAnswers?: { answers?: Array<{ value?: string }> };
      }
    >;
  }> = data?.responses ?? [];

  return rawResponses.map((resp) => {
    const answerEntries = Object.values(resp.answers ?? {}).map((ans) => {
      const qId = ans.questionId ?? '';
      const values = (ans.textAnswers?.answers ?? [])
        .map((a) => a.value ?? '')
        .filter(Boolean)
        .join(', ');
      return {
        questionId: qId,
        questionTitle: questionMap.get(qId) ?? 'Risposta',
        value: values || '—',
      };
    });

    return {
      responseId: resp.responseId ?? '',
      lastSubmittedTime: resp.lastSubmittedTime ?? '',
      respondentEmail: resp.respondentEmail,
      answers: answerEntries,
    };
  });
}

export async function createStappoBookingForm(
  accessToken: string,
  title: string,
  includeCenoneQuestions: boolean
): Promise<GoogleFormDetails> {
  const created = await apiFetch('https://forms.googleapis.com/v1/forms', accessToken, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      info: {
        title: title.trim() || 'Stappo — Prenotazione Cenone San Silvestro 2027',
        documentTitle: title.trim() || 'Stappo — Prenotazione Cenone San Silvestro 2027',
      },
    }),
  });

  const formId = created.formId as string;
  const safeFormId = encodeURIComponent(formId.trim());

  if (includeCenoneQuestions) {
    await apiFetch(
      `https://forms.googleapis.com/v1/forms/${safeFormId}:batchUpdate`,
      accessToken,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requests: [
            {
              updateFormInfo: {
                info: {
                  description:
                    "Modulo di prenotazione per il Cenone di San Silvestro 2027 da Stappo Street Wine & Food (Via Duca D'Aosta 13, Cisternino). € 65 / persona.",
                },
                updateMask: 'description',
              },
            },
            {
              createItem: {
                item: {
                  title: 'Nome e Cognome',
                  questionItem: {
                    question: {
                      required: true,
                      textQuestion: { paragraph: false },
                    },
                  },
                },
                location: { index: 0 },
              },
            },
            {
              createItem: {
                item: {
                  title: 'Numero di ospiti',
                  questionItem: {
                    question: {
                      required: true,
                      textQuestion: { paragraph: false },
                    },
                  },
                },
                location: { index: 1 },
              },
            },
            {
              createItem: {
                item: {
                  title: 'Recapito telefonico o Email',
                  questionItem: {
                    question: {
                      required: true,
                      textQuestion: { paragraph: false },
                    },
                  },
                },
                location: { index: 2 },
              },
            },
            {
              createItem: {
                item: {
                  title: 'Allergie, intolleranze o preferenze vini',
                  questionItem: {
                    question: {
                      required: false,
                      textQuestion: { paragraph: true },
                    },
                  },
                },
                location: { index: 3 },
              },
            },
          ],
        }),
      }
    );
  }

  return getFormDetails(accessToken, formId);
}
