import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

interface StappoPlaceInfo {
  id?: string;
  displayName: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
}

interface RouteStepInfo {
  instruction: string;
  distanceText: string;
}

interface ComputedRouteSummary {
  distanceText: string;
  durationText: string;
  travelMode: 'DRIVING' | 'WALKING';
  originLabel: string;
  steps: RouteStepInfo[];
}

function isQuotaError(err: unknown): boolean {
  const msg =
    err instanceof Error
      ? err.message
      : typeof err === 'string'
      ? err
      : JSON.stringify(err ?? '');
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('OverQuotaMapError') ||
    msg.includes('QuotaExceeded') ||
    msg.includes('429')
  );
}

function formatDistance(meters?: number | null): string {
  if (typeof meters !== 'number' || !Number.isFinite(meters)) return '—';
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(1)} km`;
}

function formatDuration(ms?: number | null): string {
  if (typeof ms !== 'number' || !Number.isFinite(ms)) return '—';
  const totalMinutes = Math.max(1, Math.round(ms / 60000));
  if (totalMinutes < 60) return `${totalMinutes} min`;
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return mins > 0 ? `${hours} h ${mins} min` : `${hours} h`;
}

function PlaceOriginAutocomplete({
  onSelectOrigin,
  disabled,
  defaultLabel,
}: {
  onSelectOrigin: (
    location: google.maps.LatLngLiteral,
    label: string
  ) => void;
  disabled?: boolean;
  defaultLabel: string;
}) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const containerRef = useRef<HTMLDivElement>(null);
  const onSelectRef = useRef(onSelectOrigin);
  const defaultLabelRef = useRef(defaultLabel);

  useEffect(() => {
    onSelectRef.current = onSelectOrigin;
  }, [onSelectOrigin]);

  useEffect(() => {
    defaultLabelRef.current = defaultLabel;
  }, [defaultLabel]);

  useEffect(() => {
    if (!placesLib || !containerRef.current || disabled) return;

    const autocomplete = new placesLib.PlaceAutocompleteElement({
      includedRegionCodes: ['it'],
    });
    autocomplete.style.width = '100%';
    containerRef.current.innerHTML = '';
    containerRef.current.appendChild(autocomplete);

    const handleSelect = (event: Event) => {
      const selectEvent = event as google.maps.places.PlacePredictionSelectEvent;
      if (!selectEvent.placePrediction) return;
      const place = selectEvent.placePrediction.toPlace();
      void place
        .fetchFields({
          fields: ['location', 'displayName', 'formattedAddress'],
        })
        .then(() => {
          if (place.location) {
            const loc = {
              lat: place.location.lat(),
              lng: place.location.lng(),
            };
            const label =
              place.displayName ||
              place.formattedAddress ||
              defaultLabelRef.current;
            onSelectRef.current(loc, label);
          }
        })
        .catch((err: unknown) => {
          if (isQuotaError(err)) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }
        });
    };

    autocomplete.addEventListener('gmp-select', handleSelect);

    return () => {
      autocomplete.removeEventListener('gmp-select', handleSelect);
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [placesLib, map, disabled]);

  return (
    <div
      ref={containerRef}
      className="w-full min-h-[42px] rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden"
    />
  );
}

function StappoMapInner({ compact = false }: { compact?: boolean }) {
  const { lang } = useLanguage();
  const tm = TRANSLATIONS[lang].mapPanel;

  const map = useMap();
  const coreLib = useMapsLibrary('core');
  const placesLib = useMapsLibrary('places');
  const routesLib = useMapsLibrary('routes');

  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const [stappoPlace, setStappoPlace] = useState<StappoPlaceInfo | null>(null);
  const [isLoadingPlace, setIsLoadingPlace] = useState(true);
  const [mapError, setMapError] = useState<string | null>(null);

  const [origin, setOrigin] = useState<{
    location: google.maps.LatLngLiteral;
    label: string;
  } | null>(null);
  const [travelMode, setTravelMode] = useState<'DRIVING' | 'WALKING'>('DRIVING');
  const [routeSummary, setRouteSummary] = useState<ComputedRouteSummary | null>(null);
  const [isComputingRoute, setIsComputingRoute] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [downloadFeedback, setDownloadFeedback] = useState<string | null>(null);

  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const placeLookupDoneRef = useRef(false);
  const routeInFlightRef = useRef<{ key: string } | null>(null);
  const lastRouteKeyRef = useRef<string | null>(null);

  // Resolve Stappo restaurant coordinates & Place ID via Places API (New)
  useEffect(() => {
    if (!placesLib || placeLookupDoneRef.current) return;
    let cancelled = false;

    const resolveDestination = async () => {
      setIsLoadingPlace(true);
      setMapError(null);
      try {
        const primary = await placesLib.Place.searchByText({
          textQuery: "Stappo Via Duca d'Aosta 13 Cisternino",
          fields: ['id', 'displayName', 'formattedAddress', 'location'],
          language: lang,
          region: 'IT',
          maxResultCount: 1,
        });

        let found = primary?.places?.[0];

        if (!found?.location) {
          const fallback = await placesLib.Place.searchByText({
            textQuery: "Via Duca d'Aosta 13, Cisternino, Italia",
            fields: ['id', 'displayName', 'formattedAddress', 'location'],
            language: lang,
            region: 'IT',
            maxResultCount: 1,
          });
          found = fallback?.places?.[0];
        }

        if (cancelled) return;

        if (found?.location) {
          const resolved: StappoPlaceInfo = {
            id: found.id,
            displayName: found.displayName || 'Stappo Street Wine & Food',
            formattedAddress:
              found.formattedAddress || "Via Duca d'Aosta 13, Cisternino",
            location: {
              lat: found.location.lat(),
              lng: found.location.lng(),
            },
          };
          placeLookupDoneRef.current = true;
          setStappoPlace(resolved);
          if (map) {
            map.setCenter(resolved.location);
            map.setZoom(16);
          }
        } else {
          setMapError(tm.notFoundError);
        }
      } catch (err) {
        if (cancelled) return;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setMapError(tm.loadError);
      } finally {
        if (!cancelled) {
          setIsLoadingPlace(false);
        }
      }
    };

    void resolveDestination();
    return () => {
      cancelled = true;
    };
  }, [placesLib, map, lang, tm.loadError, tm.notFoundError]);

  // Center map once both map instance and resolved place are ready
  useEffect(() => {
    if (map && stappoPlace && !routeSummary) {
      map.setCenter(stappoPlace.location);
      map.setZoom(16);
    }
  }, [map, stappoPlace, routeSummary]);

  // Clear polylines helper
  const clearRoutePolylines = useCallback(() => {
    for (const line of polylinesRef.current) {
      line.setMap(null);
    }
    polylinesRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearRoutePolylines();
    };
  }, [clearRoutePolylines]);

  // Compute route when origin, destination, travelMode, or lang changes
  const originKey = origin
    ? `${origin.location.lat.toFixed(5)},${origin.location.lng.toFixed(5)}`
    : '';
  const destKey = stappoPlace
    ? `${stappoPlace.location.lat.toFixed(5)},${stappoPlace.location.lng.toFixed(5)}`
    : '';
  const requestKey =
    originKey && destKey ? `${originKey}|${destKey}|${travelMode}|${lang}` : '';

  useEffect(() => {
    if (!requestKey || !routesLib || !map || !origin || !stappoPlace) return;
    if (lastRouteKeyRef.current === requestKey) return;
    if (routeInFlightRef.current?.key === requestKey) return;

    let cancelled = false;
    routeInFlightRef.current = { key: requestKey };
    setIsComputingRoute(true);
    setMapError(null);

    const runRoute = async () => {
      try {
        const { routes } = await routesLib.Route.computeRoutes({
          origin: origin.location,
          destination: stappoPlace.location,
          travelMode,
          language: lang,
          fields: ['path', 'distanceMeters', 'durationMillis', 'legs'],
        });

        if (cancelled) return;
        lastRouteKeyRef.current = requestKey;

        const route = routes?.[0];
        if (!route) {
          clearRoutePolylines();
          setRouteSummary(null);
          setMapError(tm.noRouteError);
          return;
        }

        clearRoutePolylines();
        const createdLines = route.createPolylines({
          polylineOptions: {
            strokeColor: '#500311',
            strokeOpacity: 0.9,
            strokeWeight: 5,
          },
        });
        for (const line of createdLines) {
          line.setMap(map);
        }
        polylinesRef.current = createdLines;

        if (route.path && route.path.length > 0 && coreLib) {
          const bounds = new coreLib.LatLngBounds();
          for (const pt of route.path) {
            bounds.extend(pt);
          }
          map.fitBounds(bounds, 44);
        }

        const rawLegs = (route as unknown as {
          legs?: Array<{
            steps?: Array<{
              distanceMeters?: number;
              instructions?: string;
              navigationInstruction?: { instructions?: string };
            }>;
          }>;
        }).legs;

        const steps: RouteStepInfo[] = (rawLegs?.[0]?.steps ?? [])
          .map((s) => ({
            instruction:
              s.instructions ||
              s.navigationInstruction?.instructions ||
              tm.fallbackStep,
            distanceText: formatDistance(s.distanceMeters),
          }))
          .filter((s) => Boolean(s.instruction));

        setRouteSummary({
          distanceText: formatDistance(route.distanceMeters),
          durationText: formatDuration(route.durationMillis),
          travelMode,
          originLabel: origin.label,
          steps,
        });
      } catch (err) {
        if (cancelled) return;
        lastRouteKeyRef.current = requestKey;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setMapError(tm.routeError);
      } finally {
        routeInFlightRef.current = null;
        if (!cancelled) {
          setIsComputingRoute(false);
        }
      }
    };

    void runRoute();
    return () => {
      cancelled = true;
    };
  }, [
    requestKey,
    routesLib,
    coreLib,
    map,
    origin,
    stappoPlace,
    travelMode,
    lang,
    clearRoutePolylines,
    tm.fallbackStep,
    tm.noRouteError,
    tm.routeError,
  ]);

  const handleUseMyLocation = () => {
    if (!('geolocation' in navigator)) {
      setMapError(tm.geoUnsupported);
      return;
    }
    setIsLocating(true);
    setMapError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsLocating(false);
        setOrigin({
          location: {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          },
          label: tm.myLocationLabel,
        });
      },
      () => {
        setIsLocating(false);
        setMapError(tm.geoDenied);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const buildNavigatorUrl = (): string => {
    const params = new URLSearchParams({
      api: '1',
      destination:
        stappoPlace?.formattedAddress || "Via Duca d'Aosta 13, Cisternino",
      travelmode: travelMode === 'WALKING' ? 'walking' : 'driving',
      hl: lang,
    });
    if (stappoPlace?.id) {
      params.set('destination_place_id', stappoPlace.id);
    }
    if (origin) {
      params.set(
        'origin',
        `${origin.location.lat},${origin.location.lng}`
      );
    }
    return `https://www.google.com/maps/dir/?${params.toString()}`;
  };

  const handleDownloadDirections = () => {
    const destName = stappoPlace?.displayName || 'Stappo Street Wine & Food';
    const destAddress =
      stappoPlace?.formattedAddress || "Via Duca d'Aosta 13, Cisternino";
    const navUrl = buildNavigatorUrl();

    const lines = [
      tm.directionsFileHeader,
      tm.directionsSubtitle,
      '--------------------------------------------------',
      `${tm.destinationLabel}: ${destName}`,
      `${tm.addressLabel}: ${destAddress}`,
      `${tm.navigatorLinkLabel}: ${navUrl}`,
    ];

    if (routeSummary) {
      lines.push('');
      lines.push(`${tm.originLabel}: ${routeSummary.originLabel}`);
      lines.push(
        `${tm.modeLabel}: ${
          routeSummary.travelMode === 'WALKING' ? tm.modeWalking : tm.modeDriving
        }`
      );
      lines.push(`${tm.distanceLabel}: ${routeSummary.distanceText}`);
      lines.push(`${tm.etaLabel}: ${routeSummary.durationText}`);

      if (routeSummary.steps.length > 0) {
        lines.push('');
        lines.push(tm.stepsHeader);
        routeSummary.steps.forEach((step, idx) => {
          lines.push(`${idx + 1}. ${step.instruction} (${step.distanceText})`);
        });
      }
    } else {
      lines.push('');
      lines.push(tm.directionsHint);
    }

    const blob = new Blob([lines.join('\n')], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Stappo_Cisternino_Directions_${lang.toUpperCase()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadFeedback(tm.downloadedFeedback);
    window.setTimeout(() => setDownloadFeedback(null), 2400);
  };

  return (
    <div className="flex flex-col gap-gutter-sm">
      {/* Interactive Map Container with explicit height (CF2) */}
      <div
        className={`relative w-full rounded-xl overflow-hidden border border-champagne-gold bg-light-surface-container ${
          compact ? 'h-56' : 'h-72'
        }`}
      >
        <GoogleMap
          mapId="DEMO_MAP_ID"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          defaultCenter={{ lat: 40.743, lng: 17.428 }}
          defaultZoom={13}
          gestureHandling="greedy"
          mapTypeControl={false}
          streetViewControl={false}
          fullscreenControl={true}
          className="w-full h-full"
        >
          {stappoPlace && (
            <AdvancedMarker
              ref={markerRef}
              position={stappoPlace.location}
              title={stappoPlace.displayName}
              onClick={() => setInfoOpen((prev) => !prev)}
            >
              <Pin
                background="#500311"
                borderColor="#C59B43"
                glyphColor="#FFF8F0"
              />
            </AdvancedMarker>
          )}

          {stappoPlace && infoOpen && marker && (
            <InfoWindow
              anchor={marker}
              onCloseClick={() => setInfoOpen(false)}
            >
              <div className="text-light-on-surface pr-2">
                <p className="font-headline font-bold text-sm text-light-primary">
                  {stappoPlace.displayName}
                </p>
                <p className="text-xs text-light-on-surface-variant">
                  {stappoPlace.formattedAddress}
                </p>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>

        {isLoadingPlace && (
          <div className="absolute inset-0 bg-light-surface-container/75 backdrop-blur-xs flex items-center justify-center gap-2 pointer-events-none">
            <span className="material-symbols-outlined text-title-lg text-light-primary animate-spin" aria-hidden="true">
              progress_activity
            </span>
            <span className="text-body-md text-light-on-surface font-semibold">
              {tm.loadingPlace}
            </span>
          </div>
        )}
      </div>

      {/* Origin & Route Controls */}
      <div className="rounded-xl bg-light-surface-container border border-light-outline-variant p-gutter-sm flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="text-label-sm uppercase text-light-secondary">
            {tm.computeHeader}
          </span>
          <div className="flex items-center gap-1 bg-light-surface-container-highest p-0.5 rounded-full">
            <button
              type="button"
              onClick={() => setTravelMode('DRIVING')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-label-sm font-label transition-colors cursor-pointer ${
                travelMode === 'DRIVING'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                directions_car
              </span>
              <span>{tm.carBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => setTravelMode('WALKING')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-label-sm font-label transition-colors cursor-pointer ${
                travelMode === 'WALKING'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                directions_walk
              </span>
              <span>{tm.walkBtn}</span>
            </button>
          </div>
        </div>

        <PlaceOriginAutocomplete
          disabled={!stappoPlace}
          defaultLabel={tm.originDefaultLabel}
          onSelectOrigin={(loc, label) => setOrigin({ location: loc, label })}
        />

        <button
          type="button"
          onClick={handleUseMyLocation}
          disabled={isLocating || !stappoPlace}
          className="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant text-label-lg font-label hover:bg-light-surface-container-high transition-colors cursor-pointer disabled:opacity-50"
        >
          <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
            my_location
          </span>
          <span>{isLocating ? tm.locatingBtn : tm.useLocationBtn}</span>
        </button>

        {isComputingRoute && (
          <div className="flex items-center justify-center gap-2 py-2 text-body-md text-light-on-surface-variant">
            <span className="material-symbols-outlined text-title-md text-light-primary animate-spin" aria-hidden="true">
              progress_activity
            </span>
            <span>{tm.computingRoute}</span>
          </div>
        )}

        {mapError && (
          <p role="alert" className="text-body-md text-light-error px-1">
            {mapError}
          </p>
        )}

        {routeSummary && (
          <div className="rounded-lg bg-light-surface-container-low border border-champagne-gold/60 p-gutter-sm flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-label-sm uppercase text-light-secondary truncate">
                {tm.fromPrefix} {routeSummary.originLabel}
              </span>
              <span className="text-title-md font-bold text-light-primary tabular-nums whitespace-nowrap">
                {routeSummary.durationText} · {routeSummary.distanceText}
              </span>
            </div>

            {routeSummary.steps.length > 0 && (
              <details className="text-body-md text-light-on-surface-variant">
                <summary className="cursor-pointer text-label-lg text-light-on-surface hover:text-light-primary py-1">
                  {tm.viewSteps(routeSummary.steps.length)}
                </summary>
                <ol className="mt-1 pl-4 list-decimal flex flex-col gap-1 max-h-40 overflow-y-auto text-xs">
                  {routeSummary.steps.map((step, idx) => (
                    <li key={idx}>
                      <span>{step.instruction}</span>{' '}
                      <span className="text-light-secondary tabular-nums">
                        ({step.distanceText})
                      </span>
                    </li>
                  ))}
                </ol>
              </details>
            )}
          </div>
        )}

        {/* Download Directions & Open in Navigator */}
        <div className="grid grid-cols-2 gap-gutter-sm pt-1">
          <button
            type="button"
            onClick={handleDownloadDirections}
            className="w-full inline-flex items-center justify-center gap-gutter-xs px-3 py-2.5 rounded-full bg-light-surface-container-high text-light-on-surface border border-light-outline-variant text-label-lg font-label hover:bg-light-surface-container-highest transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
              download
            </span>
            <span className="truncate">
              {downloadFeedback || tm.downloadBtn}
            </span>
          </button>

          <a
            href={buildNavigatorUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-gutter-xs px-3 py-2.5 rounded-full bg-light-primary text-light-on-primary text-label-lg font-label hover:bg-light-primary-container transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              navigation
            </span>
            <span className="truncate">{tm.openNavigatorBtn}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export function StappoMapPanel({ compact = false }: { compact?: boolean }) {
  const { lang } = useLanguage();
  const tm = TRANSLATIONS[lang].mapPanel;
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey) {
    return (
      <div className="rounded-xl bg-light-surface-container border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
        <p className="text-body-md text-light-on-surface-variant">
          {tm.unconfiguredText}
        </p>
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=Via+Duca+d%27Aosta+13+Cisternino&hl=${lang}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-full bg-light-primary text-light-on-primary text-label-lg font-label"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            navigation
          </span>
          <span>{tm.openNavigatorBtn}</span>
        </a>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey} language={lang} region="IT">
      <StappoMapInner compact={compact} />
    </APIProvider>
  );
}
