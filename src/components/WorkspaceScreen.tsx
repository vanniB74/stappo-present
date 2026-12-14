import { User } from 'firebase/auth';
import { useCallback, useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import {
  clearAccessToken,
  googleSignIn,
  initAuth,
  logout,
} from '../services/googleAuth';
import {
  createStappoBookingForm,
  DriveFormFile,
  getFormDetails,
  getFormResponses,
  GmailMessageSummary,
  GoogleFormDetails,
  GoogleFormResponseItem,
  listGmailMessages,
  listUserForms,
  sendGmailMessage,
  trashGmailMessage,
  UnauthorizedError,
} from '../services/workspaceApi';
import { ConfirmActionModal } from './ConfirmActionModal';
import { FestiveDecorations } from './FestiveDecorations';
import { GoogleSignInButton } from './GoogleSignInButton';

type WorkspaceTab = 'gmail' | 'forms';

interface PendingConfirm {
  title: string;
  description: string;
  details: string[];
  confirmLabel: string;
  action: () => Promise<void>;
}

export function WorkspaceScreen() {
  const { lang } = useLanguage();
  const tw = TRANSLATIONS[lang].workspace;
  const shareText = TRANSLATIONS[lang].contatti.shareText;

  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<WorkspaceTab>('gmail');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Gmail state
  const [gmailQuery, setGmailQuery] = useState('');
  const [messages, setMessages] = useState<GmailMessageSummary[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [expandedMessageId, setExpandedMessageId] = useState<string | null>(null);
  const [showComposer, setShowComposer] = useState(false);
  const [emailTo, setEmailTo] = useState('info@stappocisternino.it');
  const [emailSubject, setEmailSubject] = useState(tw.defaultSubject);
  const [emailBody, setEmailBody] = useState(tw.defaultBody);

  // Google Forms state
  const [forms, setForms] = useState<DriveFormFile[]>([]);
  const [isLoadingForms, setIsLoadingForms] = useState(false);
  const [newFormTitle, setNewFormTitle] = useState(tw.defaultFormTitle);
  const [includeCenoneQuestions, setIncludeCenoneQuestions] = useState(true);
  const [manualFormId, setManualFormId] = useState('');
  const [selectedForm, setSelectedForm] = useState<GoogleFormDetails | null>(null);
  const [formResponses, setFormResponses] = useState<GoogleFormResponseItem[]>([]);
  const [isLoadingFormDetail, setIsLoadingFormDetail] = useState(false);

  // Explicit confirmation modal for mutating operations
  const [pendingConfirm, setPendingConfirm] = useState<PendingConfirm | null>(null);
  const [isExecutingConfirm, setIsExecutingConfirm] = useState(false);

  const handleUnauthorized = useCallback(() => {
    clearAccessToken();
    setToken(null);
    setNeedsAuth(true);
    setAuthNotice(tw.sessionExpired);
  }, [tw.sessionExpired]);

  const loadGmail = useCallback(
    async (accessToken: string, queryText = '') => {
      setIsLoadingMessages(true);
      setErrorMessage(null);
      try {
        const list = await listGmailMessages(accessToken, queryText);
        setMessages(list);
      } catch (err) {
        if (err instanceof UnauthorizedError) {
          handleUnauthorized();
        } else {
          setErrorMessage(
            err instanceof Error ? err.message : tw.loadGmailError
          );
        }
      } finally {
        setIsLoadingMessages(false);
      }
    },
    [handleUnauthorized, tw.loadGmailError]
  );

  const loadForms = useCallback(
    async (accessToken: string) => {
      setIsLoadingForms(true);
      setErrorMessage(null);
      try {
        const files = await listUserForms(accessToken);
        setForms(files);
      } catch (err) {
        if (err instanceof UnauthorizedError) {
          handleUnauthorized();
        } else {
          setErrorMessage(
            err instanceof Error ? err.message : tw.loadFormsError
          );
        }
      } finally {
        setIsLoadingForms(false);
      }
    },
    [handleUnauthorized, tw.loadFormsError]
  );

  const loadSingleForm = useCallback(
    async (accessToken: string, formId: string) => {
      if (!formId.trim()) return;
      setIsLoadingFormDetail(true);
      setErrorMessage(null);
      try {
        const details = await getFormDetails(accessToken, formId);
        const responses = await getFormResponses(
          accessToken,
          formId,
          details.questions
        );
        setSelectedForm(details);
        setFormResponses(responses);
      } catch (err) {
        if (err instanceof UnauthorizedError) {
          handleUnauthorized();
        } else {
          setErrorMessage(
            err instanceof Error ? err.message : tw.loadFormDetailError
          );
        }
      } finally {
        setIsLoadingFormDetail(false);
      }
    },
    [handleUnauthorized, tw.loadFormDetailError]
  );

  useEffect(() => {
    const unsubscribe = initAuth(
      (signedInUser, accessToken) => {
        setUser(signedInUser);
        setToken(accessToken);
        setNeedsAuth(false);
        setIsCheckingAuth(false);
      },
      () => {
        setUser(null);
        setToken(null);
        setNeedsAuth(true);
        setIsCheckingAuth(false);
      }
    );
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!needsAuth && token) {
      if (activeTab === 'gmail') {
        void loadGmail(token, gmailQuery);
      } else {
        void loadForms(token);
      }
    }
  }, [activeTab, needsAuth, token]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setAuthNotice(null);
    setErrorMessage(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setToken(result.accessToken);
        setNeedsAuth(false);
        setStatusMessage(tw.authSuccess);
      }
    } catch {
      setAuthNotice(tw.authPopupError);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setMessages([]);
    setForms([]);
    setSelectedForm(null);
    setFormResponses([]);
    setStatusMessage(null);
    setErrorMessage(null);
    setNeedsAuth(true);
  };

  const requestSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    if (!emailTo.trim() || !emailSubject.trim() || !emailBody.trim()) {
      setErrorMessage(tw.fillFieldsError);
      return;
    }

    setPendingConfirm({
      title: tw.confirmSendTitle,
      description: tw.confirmSendDesc,
      details: [
        `${tw.confirmToPrefix} ${emailTo.trim()}`,
        `${tw.confirmSubjectPrefix} ${emailSubject.trim()}`,
      ],
      confirmLabel: tw.confirmSendBtn,
      action: async () => {
        await sendGmailMessage(token, emailTo, emailSubject, emailBody);
        setStatusMessage(tw.emailSentStatus(emailTo.trim()));
        setShowComposer(false);
        await loadGmail(token, gmailQuery);
      },
    });
  };

  const requestTrashEmail = (msg: GmailMessageSummary) => {
    if (!token) return;
    setPendingConfirm({
      title: tw.confirmTrashTitle,
      description: tw.confirmTrashDesc,
      details: [
        `${tw.confirmSubjectPrefix} ${msg.subject}`,
        `${tw.confirmFromPrefix} ${msg.from}`,
      ],
      confirmLabel: tw.confirmTrashBtn,
      action: async () => {
        await trashGmailMessage(token, msg.id);
        setStatusMessage(tw.trashedStatus);
        if (expandedMessageId === msg.id) setExpandedMessageId(null);
        await loadGmail(token, gmailQuery);
      },
    });
  };

  const requestCreateForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    const cleanTitle = newFormTitle.trim() || tw.defaultFormTitle;

    setPendingConfirm({
      title: tw.confirmCreateFormTitle,
      description: tw.confirmCreateFormDesc,
      details: [
        `${tw.confirmFormTitlePrefix} ${cleanTitle}`,
        includeCenoneQuestions ? tw.confirmFormFieldsYes : tw.confirmFormFieldsNo,
      ],
      confirmLabel: tw.confirmCreateFormBtn,
      action: async () => {
        const created = await createStappoBookingForm(
          token,
          cleanTitle,
          includeCenoneQuestions
        );
        setSelectedForm(created);
        setFormResponses([]);
        setStatusMessage(tw.formCreatedStatus(created.title));
        await loadForms(token);
      },
    });
  };

  const runPendingConfirm = async () => {
    if (!pendingConfirm) return;
    setIsExecutingConfirm(true);
    setErrorMessage(null);
    try {
      await pendingConfirm.action();
      setPendingConfirm(null);
    } catch (err) {
      setPendingConfirm(null);
      if (err instanceof UnauthorizedError) {
        handleUnauthorized();
      } else {
        setErrorMessage(err instanceof Error ? err.message : tw.opFailedError);
      }
    } finally {
      setIsExecutingConfirm(false);
    }
  };

  return (
    <div className="min-h-full w-full max-w-md mx-auto relative overflow-hidden flex flex-col justify-between px-page-margin py-gutter-md gap-gutter-md">
      <FestiveDecorations variant="detail" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between gap-gutter-sm">
        <div className="flex flex-col">
          <span className="text-label-sm uppercase text-light-secondary">
            {tw.headerKicker}
          </span>
          <h1 className="font-headline text-title-lg text-light-on-surface">
            {tw.headerTitle}
          </h1>
        </div>

        {!needsAuth && user && (
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1 px-gutter-sm py-1.5 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant text-label-sm font-label hover:bg-light-surface-container-high transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              logout
            </span>
            <span>{tw.logoutBtn}</span>
          </button>
        )}
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col gap-gutter-md">
        {isCheckingAuth ? (
          <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-xl flex flex-col items-center justify-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-display-lg text-light-primary animate-spin"
              aria-hidden="true"
            >
              progress_activity
            </span>
            <p className="text-body-md text-light-on-surface-variant">
              {tw.checkingAuth}
            </p>
          </div>
        ) : needsAuth ? (
          <article className="w-full rounded-xl bg-light-surface-container-low border border-champagne-gold overflow-hidden shadow-sm p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="text-label-sm uppercase text-light-secondary">
                {tw.authKicker}
              </span>
              <h2 className="font-headline text-headline-lg-mobile text-light-on-surface text-balance">
                {tw.authTitle}
              </h2>
              <p className="text-body-md text-light-on-surface-variant text-pretty">
                {tw.authDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant">
              <div className="flex items-start gap-gutter-sm p-gutter-sm rounded-lg bg-light-surface-container">
                <span
                  className="material-symbols-outlined text-title-md text-light-primary shrink-0"
                  aria-hidden="true"
                >
                  mail
                </span>
                <div className="flex flex-col">
                  <span className="text-label-lg text-light-on-surface">
                    {tw.gmailFeatureTitle}
                  </span>
                  <span className="text-body-md text-light-on-surface-variant">
                    {tw.gmailFeatureDesc}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-gutter-sm p-gutter-sm rounded-lg bg-light-surface-container">
                <span
                  className="material-symbols-outlined text-title-md text-light-secondary shrink-0"
                  aria-hidden="true"
                >
                  assignment
                </span>
                <div className="flex flex-col">
                  <span className="text-label-lg text-light-on-surface">
                    {tw.formsFeatureTitle}
                  </span>
                  <span className="text-body-md text-light-on-surface-variant">
                    {tw.formsFeatureDesc}
                  </span>
                </div>
              </div>
            </div>

            {authNotice && (
              <div
                role="alert"
                className="rounded-lg bg-light-error-container text-light-on-error-container p-gutter-sm text-body-md"
              >
                {authNotice}
              </div>
            )}

            <GoogleSignInButton
              onClick={handleLogin}
              disabled={isLoggingIn}
              label={isLoggingIn ? tw.signingInBtn : tw.signInBtn}
            />
          </article>
        ) : (
          <div className="flex flex-col gap-gutter-md">
            {/* Signed-in account summary + Service Switcher */}
            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <div className="flex flex-col min-w-0">
                  <span className="text-label-sm uppercase text-light-secondary">
                    {tw.connectedAccount}
                  </span>
                  <span className="text-title-md text-light-on-surface truncate">
                    {user?.displayName || user?.email || tw.defaultAccountName}
                  </span>
                  {user?.email && (
                    <span className="text-label-sm text-light-on-surface-variant truncate">
                      {user.email}
                    </span>
                  )}
                </div>
                <span className="material-symbols-outlined text-headline-md text-champagne-gold shrink-0" aria-hidden="true">
                  verified
                </span>
              </div>

              {/* Segmented Tab Switcher: Gmail / Google Forms */}
              <div className="grid grid-cols-2 gap-gutter-xs p-1 rounded-full bg-light-surface-container-highest">
                <button
                  type="button"
                  onClick={() => setActiveTab('gmail')}
                  className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-label-lg font-label transition-colors cursor-pointer ${
                    activeTab === 'gmail'
                      ? 'bg-light-primary text-light-on-primary shadow-xs'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                    mail
                  </span>
                  <span>{tw.tabGmail}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('forms')}
                  className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-label-lg font-label transition-colors cursor-pointer ${
                    activeTab === 'forms'
                      ? 'bg-light-primary text-light-on-primary shadow-xs'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                    assignment
                  </span>
                  <span>{tw.tabForms}</span>
                </button>
              </div>
            </div>

            {statusMessage && (
              <div
                role="status"
                className="rounded-lg bg-light-secondary-container text-light-on-secondary-container p-gutter-sm text-body-md flex items-center justify-between gap-gutter-sm"
              >
                <span>{statusMessage}</span>
                <button
                  type="button"
                  onClick={() => setStatusMessage(null)}
                  aria-label={tw.closeNoticeAria}
                  className="text-light-on-secondary-container hover:opacity-75 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="rounded-lg bg-light-error-container text-light-on-error-container p-gutter-sm text-body-md flex items-center justify-between gap-gutter-sm"
              >
                <span>{errorMessage}</span>
                <button
                  type="button"
                  onClick={() => setErrorMessage(null)}
                  aria-label={tw.closeErrorAria}
                  className="text-light-on-error-container hover:opacity-75 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
            )}

            {/* GMAIL PANEL */}
            {activeTab === 'gmail' && (
              <section className="flex flex-col gap-gutter-md">
                {/* Composer Toggle + Form */}
                <div className="rounded-xl bg-light-surface-container-low border border-champagne-gold p-gutter-md flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <h2 className="font-headline text-title-lg text-light-on-surface">
                      {tw.gmailTitle}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setShowComposer((prev) => !prev)}
                      className="inline-flex items-center gap-1 px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary text-label-lg font-label hover:bg-light-primary-container transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        {showComposer ? 'close' : 'edit'}
                      </span>
                      <span>
                        {showComposer ? tw.closeComposerBtn : tw.writeEmailBtn}
                      </span>
                    </button>
                  </div>

                  {showComposer && (
                    <form
                      onSubmit={requestSendEmail}
                      className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant"
                    >
                      <div className="flex flex-col gap-1">
                        <label
                          htmlFor="gmail-to"
                          className="text-label-sm uppercase text-light-secondary"
                        >
                          {tw.toLabel}
                        </label>
                        <input
                          id="gmail-to"
                          type="email"
                          required
                          value={emailTo}
                          onChange={(e) => setEmailTo(e.target.value)}
                          placeholder={tw.toPlaceholder}
                          className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label
                          htmlFor="gmail-subject"
                          className="text-label-sm uppercase text-light-secondary"
                        >
                          {tw.subjectLabel}
                        </label>
                        <input
                          id="gmail-subject"
                          type="text"
                          required
                          value={emailSubject}
                          onChange={(e) => setEmailSubject(e.target.value)}
                          className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <div className="flex items-center justify-between gap-gutter-sm">
                          <label
                            htmlFor="gmail-body"
                            className="text-label-sm uppercase text-light-secondary"
                          >
                            {tw.bodyLabel}
                          </label>
                          <button
                            type="button"
                            onClick={() =>
                              setEmailBody(`${tw.insertMenuPrefix}\n\n${shareText}`)
                            }
                            className="text-label-sm text-light-primary underline hover:opacity-80 cursor-pointer"
                          >
                            {tw.insertMenuBtn}
                          </button>
                        </div>
                        <textarea
                          id="gmail-body"
                          rows={5}
                          required
                          value={emailBody}
                          onChange={(e) => setEmailBody(e.target.value)}
                          className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-full bg-light-primary text-light-on-primary text-label-lg font-label hover:bg-light-primary-container transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          send
                        </span>
                        <span>{tw.sendEmailBtn}</span>
                      </button>
                    </form>
                  )}

                  {/* Search & Refresh */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (token) void loadGmail(token, gmailQuery);
                    }}
                    className="flex items-center gap-gutter-xs pt-gutter-xs"
                  >
                    <input
                      type="search"
                      value={gmailQuery}
                      onChange={(e) => setGmailQuery(e.target.value)}
                      placeholder={tw.searchPlaceholder}
                      aria-label={tw.searchAria}
                      className="flex-1 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label={tw.searchAria}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-high text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-highest transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        search
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => token && void loadGmail(token, gmailQuery)}
                      aria-label={tw.refreshGmailAria}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-high text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-highest transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        refresh
                      </span>
                    </button>
                  </form>
                </div>

                {/* Live Gmail Messages List */}
                {isLoadingMessages ? (
                  <div className="flex flex-col gap-gutter-sm">
                    {[1, 2, 3].map((n) => (
                      <div
                        key={n}
                        className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md animate-pulse flex flex-col gap-2"
                      >
                        <div className="h-4 w-2/3 rounded bg-light-surface-container-highest" />
                        <div className="h-3 w-1/2 rounded bg-light-surface-container-highest" />
                        <div className="h-3 w-full rounded bg-light-surface-container-highest" />
                      </div>
                    ))}
                  </div>
                ) : messages.length === 0 ? (
                  <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg text-center flex flex-col items-center gap-gutter-xs">
                    <span className="material-symbols-outlined text-headline-lg text-light-outline" aria-hidden="true">
                      inbox
                    </span>
                    <p className="text-title-md text-light-on-surface">
                      {tw.noMessagesTitle}
                    </p>
                    <p className="text-body-md text-light-on-surface-variant">
                      {gmailQuery.trim()
                        ? tw.noMessagesSearch
                        : tw.noMessagesEmpty}
                    </p>
                  </div>
                ) : (
                  <ul className="flex flex-col gap-gutter-sm">
                    {messages.map((msg) => {
                      const isExpanded = expandedMessageId === msg.id;
                      return (
                        <li
                          key={msg.id}
                          className="rounded-xl bg-light-surface-container-low border border-light-outline-variant overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedMessageId(isExpanded ? null : msg.id)
                            }
                            className="w-full p-gutter-md text-left flex flex-col gap-1 hover:bg-light-surface-container transition-colors cursor-pointer"
                          >
                            <div className="flex items-start justify-between gap-gutter-sm">
                              <span
                                className={`text-title-md text-light-on-surface line-clamp-1 ${
                                  msg.isUnread ? 'font-bold' : 'font-semibold'
                                }`}
                              >
                                {msg.subject}
                              </span>
                              <span
                                className="material-symbols-outlined text-title-md text-light-on-surface-variant shrink-0"
                                aria-hidden="true"
                              >
                                {isExpanded ? 'expand_less' : 'expand_more'}
                              </span>
                            </div>
                            <span className="text-label-sm text-light-secondary truncate">
                              {msg.from}
                            </span>
                            <p className="text-body-md text-light-on-surface-variant line-clamp-2">
                              {msg.snippet}
                            </p>
                          </button>

                          {isExpanded && (
                            <div className="px-gutter-md pb-gutter-md pt-gutter-xs border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm bg-light-surface-container">
                              <button
                                type="button"
                                onClick={() => {
                                  const match = msg.from.match(/<([^>]+)>/);
                                  setEmailTo(match ? match[1] : msg.from);
                                  setEmailSubject(
                                    msg.subject.startsWith('Re:')
                                      ? msg.subject
                                      : `Re: ${msg.subject}`
                                  );
                                  setShowComposer(true);
                                }}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary text-label-sm font-label hover:bg-light-primary-container transition-colors cursor-pointer"
                              >
                                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                                  reply
                                </span>
                                <span>{tw.replyBtn}</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => requestTrashEmail(msg)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-light-error-container text-light-on-error-container text-label-sm font-label hover:opacity-90 transition-opacity cursor-pointer"
                              >
                                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                                  delete
                                </span>
                                <span>{tw.trashBtn}</span>
                              </button>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
            )}

            {/* GOOGLE FORMS PANEL */}
            {activeTab === 'forms' && (
              <section className="flex flex-col gap-gutter-md">
                {/* Create New Google Form */}
                <form
                  onSubmit={requestCreateForm}
                  className="rounded-xl bg-light-surface-container-low border border-champagne-gold p-gutter-md flex flex-col gap-gutter-sm"
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="text-label-sm uppercase text-light-secondary">
                      {tw.newFormKicker}
                    </span>
                    <h2 className="font-headline text-title-lg text-light-on-surface">
                      {tw.createFormTitle}
                    </h2>
                  </div>

                  <input
                    type="text"
                    required
                    value={newFormTitle}
                    onChange={(e) => setNewFormTitle(e.target.value)}
                    placeholder={tw.formTitlePlaceholder}
                    aria-label={tw.formTitleAria}
                    className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />

                  <label className="flex items-center gap-gutter-sm text-body-md text-light-on-surface-variant cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeCenoneQuestions}
                      onChange={(e) => setIncludeCenoneQuestions(e.target.checked)}
                      className="rounded border-light-outline text-light-primary focus:ring-light-primary"
                    />
                    <span>{tw.includeQuestionsLabel}</span>
                  </label>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-full bg-light-primary text-light-on-primary text-label-lg font-label hover:bg-light-primary-container transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      add_circle
                    </span>
                    <span>{tw.createFormBtn}</span>
                  </button>
                </form>

                {/* Open Form by ID */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (token && manualFormId.trim()) {
                      void loadSingleForm(token, manualFormId);
                    }
                  }}
                  className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
                >
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <h3 className="font-headline text-title-md text-light-on-surface">
                      {tw.yourFormsTitle}
                    </h3>
                    <button
                      type="button"
                      onClick={() => token && void loadForms(token)}
                      aria-label={tw.refreshFormsAria}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-high text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-highest transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        refresh
                      </span>
                    </button>
                  </div>

                  <div className="flex items-center gap-gutter-xs">
                    <input
                      type="text"
                      value={manualFormId}
                      onChange={(e) => setManualFormId(e.target.value)}
                      placeholder={tw.pasteFormIdPlaceholder}
                      aria-label={tw.formIdAria}
                      className="flex-1 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="px-gutter-md py-2 rounded-full bg-light-surface-container-high text-light-on-surface border border-light-outline-variant text-label-lg font-label hover:bg-light-surface-container-highest transition-colors cursor-pointer"
                    >
                      {tw.openFormBtn}
                    </button>
                  </div>

                  {isLoadingForms ? (
                    <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
                      {[1, 2].map((n) => (
                        <div
                          key={n}
                          className="h-12 rounded-lg bg-light-surface-container-highest animate-pulse"
                        />
                      ))}
                    </div>
                  ) : forms.length === 0 ? (
                    <p className="text-body-md text-light-on-surface-variant py-gutter-xs">
                      {tw.noFormsFound}
                    </p>
                  ) : (
                    <ul className="flex flex-col gap-gutter-xs pt-gutter-xs">
                      {forms.map((file) => {
                        const isSelected = selectedForm?.formId === file.id;
                        return (
                          <li key={file.id}>
                            <button
                              type="button"
                              onClick={() => token && void loadSingleForm(token, file.id)}
                              className={`w-full flex items-center justify-between gap-gutter-sm p-gutter-sm rounded-lg border text-left transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-light-secondary-container text-light-on-secondary-container border-champagne-gold'
                                  : 'bg-light-surface-container border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-high'
                              }`}
                            >
                              <div className="flex items-center gap-gutter-sm min-w-0">
                                <span
                                  className="material-symbols-outlined text-title-md shrink-0"
                                  aria-hidden="true"
                                >
                                  description
                                </span>
                                <span className="text-title-md truncate">
                                  {file.name}
                                </span>
                              </div>
                              <span
                                className="material-symbols-outlined text-title-md shrink-0"
                                aria-hidden="true"
                              >
                                chevron_right
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </form>

                {/* Selected Form Details & Live Responses */}
                {isLoadingFormDetail && (
                  <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex items-center justify-center gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-title-lg text-light-primary animate-spin"
                      aria-hidden="true"
                    >
                      progress_activity
                    </span>
                    <span className="text-body-md text-light-on-surface-variant">
                      {tw.loadingFormDetail}
                    </span>
                  </div>
                )}

                {!isLoadingFormDetail && selectedForm && (
                  <article className="rounded-xl bg-light-surface-container-low border border-champagne-gold p-gutter-md flex flex-col gap-gutter-md">
                    <div className="flex flex-col gap-1 border-b border-light-outline-variant pb-gutter-sm">
                      <span className="text-label-sm uppercase text-light-secondary">
                        {tw.selectedFormKicker}
                      </span>
                      <h3 className="font-headline text-title-lg text-light-on-surface">
                        {selectedForm.title}
                      </h3>
                      {selectedForm.description && (
                        <p className="text-body-md text-light-on-surface-variant">
                          {selectedForm.description}
                        </p>
                      )}
                      {selectedForm.responderUri && (
                        <a
                          href={selectedForm.responderUri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center justify-center gap-1.5 px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary text-label-lg font-label hover:bg-light-primary-container transition-colors"
                        >
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            open_in_new
                          </span>
                          <span>{tw.openPublicFormBtn}</span>
                        </a>
                      )}
                    </div>

                    <div className="flex flex-col gap-gutter-xs">
                      <span className="text-label-sm uppercase text-light-secondary">
                        {tw.questionsCount(selectedForm.questions.length)}
                      </span>
                      {selectedForm.questions.length === 0 ? (
                        <p className="text-body-md text-light-on-surface-variant">
                          {tw.noQuestions}
                        </p>
                      ) : (
                        <ul className="flex flex-col gap-1">
                          {selectedForm.questions.map((q) => (
                            <li
                              key={q.itemId}
                              className="text-body-md text-light-on-surface bg-light-surface-container rounded-lg px-3 py-2 flex items-center justify-between gap-2"
                            >
                              <span>{q.title}</span>
                              {q.required && (
                                <span className="text-label-sm text-light-primary">
                                  {tw.requiredBadge}
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-light-outline-variant">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-label-sm uppercase text-light-secondary">
                          {tw.responsesCount(formResponses.length)}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            token && void loadSingleForm(token, selectedForm.formId)
                          }
                          className="text-label-sm text-light-primary underline cursor-pointer"
                        >
                          {tw.refreshResponsesBtn}
                        </button>
                      </div>

                      {formResponses.length === 0 ? (
                        <p className="text-body-md text-light-on-surface-variant bg-light-surface-container rounded-lg p-gutter-sm">
                          {tw.noResponses}
                        </p>
                      ) : (
                        <ul className="flex flex-col gap-gutter-sm">
                          {formResponses.map((resp) => (
                            <li
                              key={resp.responseId}
                              className="rounded-lg bg-light-surface-container border border-light-outline-variant p-gutter-sm flex flex-col gap-1"
                            >
                              <div className="flex items-center justify-between gap-2 text-label-sm text-light-secondary">
                                <span>
                                  {resp.respondentEmail || tw.guestLabel}
                                </span>
                                <span className="tabular-nums">
                                  {resp.lastSubmittedTime
                                    ? new Date(resp.lastSubmittedTime).toLocaleString(
                                        tw.localeCode
                                      )
                                    : ''}
                                </span>
                              </div>
                              {resp.answers.map((ans) => (
                                <div key={ans.questionId} className="text-body-md">
                                  <strong className="font-semibold text-light-on-surface">
                                    {ans.questionTitle}:
                                  </strong>{' '}
                                  <span className="text-light-on-surface-variant">
                                    {ans.value}
                                  </span>
                                </div>
                              ))}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </article>
                )}
              </section>
            )}
          </div>
        )}
      </main>

      <ConfirmActionModal
        open={Boolean(pendingConfirm)}
        title={pendingConfirm?.title ?? ''}
        description={pendingConfirm?.description ?? ''}
        details={pendingConfirm?.details}
        confirmLabel={pendingConfirm?.confirmLabel}
        cancelLabel={tw.modalCancel}
        loadingLabel={tw.modalSending}
        isLoading={isExecutingConfirm}
        onConfirm={runPendingConfirm}
        onCancel={() => !isExecutingConfirm && setPendingConfirm(null)}
      />
    </div>
  );
}
