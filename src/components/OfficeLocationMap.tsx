import { useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ArrowUpRight, MapPin, Navigation } from 'lucide-react';
import { SITE_CONFIG } from '../data/content';

type LatLngLiteral = {
  lat: number;
  lng: number;
};

interface ResolvedOfficePlace {
  displayName: string;
  formattedAddress: string;
  location: LatLngLiteral;
  googleMapsURI: string;
}

const RECIFE_VIEWPORT_CENTER: LatLngLiteral = {
  lat: -8.0476,
  lng: -34.877,
};

const PLACE_SEARCH_QUERY = 'João Pedro Dias - Psicólogo Recife';
const FALLBACK_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Jo%C3%A3o+Pedro+Dias+Psic%C3%B3logo+Recife';

function isQuotaError(err: unknown): boolean {
  const text = String(err ?? '');
  return (
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('OVER_QUERY_LIMIT') ||
    text.includes('QuotaExceeded') ||
    text.includes('429')
  );
}

interface MapContentProps {
  onPlaceResolved: (place: ResolvedOfficePlace | null) => void;
  onStatusChange: (status: 'loading' | 'ready' | 'not-found' | 'error') => void;
  resolvedPlace: ResolvedOfficePlace | null;
}

function OfficeMapInner({
  onPlaceResolved,
  onStatusChange,
  resolvedPlace,
}: MapContentProps) {
  const map = useMap();
  const placesLibrary = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  useEffect(() => {
    if (!placesLibrary || !map) return;

    let cancelled = false;

    async function lookupOffice() {
      onStatusChange('loading');
      try {
        // Places API (New): Place.searchByText keeps request in Text Search Pro SKU
        // Docs: https://developers.google.com/maps/documentation/javascript/place-search?utm_campaign=gmp_mcp_codeassist_v1_aistudio
        const { places } = await placesLibrary.Place.searchByText({
          textQuery: PLACE_SEARCH_QUERY,
          fields: [
            'id',
            'displayName',
            'formattedAddress',
            'location',
            'googleMapsURI',
          ],
          language: 'pt-BR',
          region: 'BR',
          maxResultCount: 1,
        });

        if (cancelled) return;

        const match = places?.[0];
        const loc = match?.location;

        if (match && loc) {
          const latLng: LatLngLiteral = {
            lat: typeof loc.lat === 'function' ? loc.lat() : Number(loc.lat),
            lng: typeof loc.lng === 'function' ? loc.lng() : Number(loc.lng),
          };

          const resolved: ResolvedOfficePlace = {
            displayName: match.displayName || `${SITE_CONFIG.name} — Psicólogo`,
            formattedAddress: match.formattedAddress || SITE_CONFIG.city,
            location: latLng,
            googleMapsURI: match.googleMapsURI || FALLBACK_MAPS_URL,
          };

          onPlaceResolved(resolved);
          onStatusChange('ready');
          map.panTo(latLng);
          map.setZoom(16);
        } else {
          onPlaceResolved(null);
          onStatusChange('not-found');
        }
      } catch (err) {
        if (cancelled) return;
        console.error('Places lookup error:', err);
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onPlaceResolved(null);
        onStatusChange('error');
      }
    }

    void lookupOffice();

    return () => {
      cancelled = true;
    };
  }, [placesLibrary, map, onPlaceResolved, onStatusChange]);

  return (
    <>
      {resolvedPlace && (
        <AdvancedMarker
          ref={markerRef}
          position={resolvedPlace.location}
          title={resolvedPlace.displayName}
          onClick={() => setInfoOpen((prev) => !prev)}
        >
          <Pin
            background="#1E2A24"
            borderColor="#DF6D27"
            glyphColor="#F08C3A"
            scale={1.15}
          />
        </AdvancedMarker>
      )}

      {resolvedPlace && infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 font-sans text-[#1E2A24]">
            <p className="font-semibold text-[13px] leading-snug">
              {resolvedPlace.displayName}
            </p>
            <p className="mt-1 text-xs text-[#5C645F] leading-relaxed">
              {resolvedPlace.formattedAddress}
            </p>
            <a
              href={resolvedPlace.googleMapsURI}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#B54812] underline underline-offset-2 hover:text-[#1E2A24]"
            >
              <span>Abrir no Google Maps</span>
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function OfficeLocationMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const [resolvedPlace, setResolvedPlace] =
    useState<ResolvedOfficePlace | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'not-found' | 'error'>(
    apiKey ? 'loading' : 'error'
  );

  const mapsDestinationUrl = resolvedPlace?.googleMapsURI || FALLBACK_MAPS_URL;

  return (
    <div className="flex flex-col h-full justify-between gap-5">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium tracking-[0.04em] text-[#B54812] mb-1.5">
            Consultório presencial
          </p>
          <h3 className="font-serif text-[1.75rem] sm:text-[2rem] font-normal text-[#1E2A24] leading-[1.12]">
            Onde nos <em className="italic font-normal text-[#C85A17]">encontramos</em>
          </h3>
        </div>

        <a
          href={mapsDestinationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-medium text-[#1E2A24] hover:text-[#B54812] transition-colors whitespace-nowrap"
        >
          <span className="editorial-underline">Como chegar</span>
          <ArrowUpRight className="w-4 h-4 text-[#C85A17]" aria-hidden="true" />
        </a>
      </div>

      {/* Interactive Google Map Canvas (explicit height prevents 0x0 collapse) */}
      <div className="relative w-full h-[280px] sm:h-[310px] lg:flex-1 lg:min-h-[300px] rounded-2xl overflow-hidden border border-[#DF6D27]/35 bg-[#EFECE4]">
        {apiKey ? (
          <APIProvider apiKey={apiKey} language="pt-BR" region="BR">
            <GoogleMap
              defaultCenter={RECIFE_VIEWPORT_CENTER}
              defaultZoom={13}
              mapId="DEMO_MAP_ID"
              gestureHandling="cooperative"
              streetViewControl={false}
              mapTypeControl={false}
              fullscreenControl={true}
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{ width: '100%', height: '100%' }}
            >
              <OfficeMapInner
                onPlaceResolved={setResolvedPlace}
                onStatusChange={setStatus}
                resolvedPlace={resolvedPlace}
              />
            </GoogleMap>
          </APIProvider>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F6E8DC]">
            <MapPin className="w-6 h-6 text-[#C85A17] mb-3" aria-hidden="true" />
            <p className="font-serif text-xl text-[#1E2A24]">
              Recife, Pernambuco
            </p>
            <p className="mt-1.5 text-sm text-[#5C645F] max-w-[32ch]">
              Consulte a localização exata e rotas diretamente pelo Google Maps.
            </p>
            <a
              href={FALLBACK_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#B84A14] text-[#FFFFFF] text-sm font-medium hover:bg-[#9F3D0D] transition-colors"
            >
              <span>Abrir no Google Maps</span>
              <ArrowUpRight className="w-4 h-4 text-[#FDE6D4]" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>

      {/* Address & Quick Route Strip */}
      <div className="pt-4 border-t border-[#DF6D27]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <MapPin
            className="w-4 h-4 text-[#C85A17] shrink-0 mt-1"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#1E2A24] leading-snug">
              {resolvedPlace?.displayName || `${SITE_CONFIG.name} — Psicólogo Recife`}
            </p>
            <p className="text-xs sm:text-sm text-[#5C645F] leading-relaxed mt-0.5">
              {status === 'loading'
                ? 'Carregando endereço pelo Google Maps…'
                : resolvedPlace?.formattedAddress ||
                  'Recife, PE · Atendimento presencial e online'}
            </p>
          </div>
        </div>

        <a
          href={mapsDestinationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-full bg-[#FFFFFF] border border-[#DF6D27]/45 text-xs sm:text-sm font-medium text-[#1E2A24] hover:bg-[#B84A14] hover:text-[#FFFFFF] hover:border-[#B84A14] transition-colors whitespace-nowrap shrink-0"
        >
          <Navigation className="w-3.5 h-3.5 text-[#C85A17] group-hover:text-[#FDE6D4] transition-colors" aria-hidden="true" />
          <span>Ver rota</span>
        </a>
      </div>
    </div>
  );
}
