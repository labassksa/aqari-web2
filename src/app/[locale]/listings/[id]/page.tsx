import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PhotoGallery from "@/components/listings/PhotoGallery";
import OpenInApp from "@/components/listings/OpenInApp";
import DescriptionClient from "@/components/listings/DescriptionClient";
import { getListing } from "@/lib/api";
import { formatPrice, formatListingType, formatAdNumber, timeAgo } from "@/lib/format";
import { Bed, Bath, Home, Maximize2, MapPin, Star, Phone, MessageCircle } from "lucide-react";

interface Props {
  params: Promise<{ id: string; locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const { id } = await params;
    const listing = await getListing(id);
    return {
      title: `${listing.title} - أقورا`,
      description: `${listing.city} · ${formatPrice(listing.price)} · ${listing.area ?? ""}م²`,
      openGraph: {
        title: listing.title,
        description: `${listing.city} · ${formatPrice(listing.price)}`,
        images: listing.coverPhoto ? [{ url: listing.coverPhoto }] : [],
      },
      alternates: {
        canonical: `https://aqora.sa/listings/${id}`,
      },
    };
  } catch {
    return { title: "عقار | أقورا" };
  }
}

const FEATURE_LABELS: Record<string, string> = {
  water: "مياه",
  electricity: "كهرباء",
  elevator: "مصعد",
  furnished: "مفروش",
  kitchen: "مطبخ",
  parking: "موقف سيارة",
  pool: "مسبح",
  gym: "صالة رياضية",
  security: "حراسة أمنية",
  ac: "تكييف مركزي",
};

const FEATURE_ICONS: Record<string, string> = {
  water: "💧", electricity: "⚡", elevator: "🛗", furnished: "🛋️",
  kitchen: "🍳", parking: "🚗", pool: "🏊", gym: "💪",
  security: "🔐", ac: "❄️",
};

export default async function ListingDetailPage({ params }: Props) {
  const { id } = await params;

  let listing;
  try {
    listing = await getListing(id);
  } catch {
    notFound();
  }

  const photos = listing.photos?.length ? listing.photos : listing.coverPhoto ? [listing.coverPhoto] : [];
  const enabledFeatures = listing.features
    ? Object.entries(listing.features).filter(([, v]) => v === true)
    : [];
  const ownerPhone = listing.owner?.phone;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white pb-28 sm:pb-8">

        {/* Photo gallery */}
        <PhotoGallery photos={photos} title={listing.title} />

        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-8">

          {/* Header */}
          <div>
            {listing.adNumber && (
              <p className="text-xs text-gray-400 mb-1">{formatAdNumber(listing.adNumber)}</p>
            )}
            <h1 className="text-2xl sm:text-3xl font-black text-[#222222] leading-snug mb-3">
              {listing.title}
            </h1>
            <p className="flex items-center gap-1.5 text-sm text-[#717171]">
              <MapPin size={14} className="text-[#F5A623]" />
              {listing.city}
              {listing.district ? ` · ${listing.district}` : ""}
              {` · ${listing.category}`}
              {` · ${formatListingType(listing.listingType)}`}
            </p>
          </div>

          {/* Price */}
          <div>
            <p className="text-3xl font-black text-[#F5A623]">
              {formatPrice(listing.price)}
            </p>
            {listing.pricePerMeter && (
              <p className="text-sm text-[#717171] mt-1">
                {formatPrice(listing.pricePerMeter)} / م²
              </p>
            )}
          </div>

          {/* Stats row */}
          {(listing.bedrooms !== undefined || listing.bathrooms !== undefined || listing.livingRooms !== undefined || listing.area) && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {listing.area && (
                <div className="bg-[#F9F9F9] rounded-2xl p-4 text-center">
                  <Maximize2 size={20} className="text-[#F5A623] mx-auto mb-1.5" />
                  <p className="text-lg font-bold text-[#222222]">{listing.area}</p>
                  <p className="text-xs text-[#717171]">م²</p>
                </div>
              )}
              {listing.bedrooms !== undefined && (
                <div className="bg-[#F9F9F9] rounded-2xl p-4 text-center">
                  <Bed size={20} className="text-[#F5A623] mx-auto mb-1.5" />
                  <p className="text-lg font-bold text-[#222222]">{listing.bedrooms}</p>
                  <p className="text-xs text-[#717171]">غرف نوم</p>
                </div>
              )}
              {listing.bathrooms !== undefined && (
                <div className="bg-[#F9F9F9] rounded-2xl p-4 text-center">
                  <Bath size={20} className="text-[#F5A623] mx-auto mb-1.5" />
                  <p className="text-lg font-bold text-[#222222]">{listing.bathrooms}</p>
                  <p className="text-xs text-[#717171]">دورات مياه</p>
                </div>
              )}
              {listing.livingRooms !== undefined && (
                <div className="bg-[#F9F9F9] rounded-2xl p-4 text-center">
                  <Home size={20} className="text-[#F5A623] mx-auto mb-1.5" />
                  <p className="text-lg font-bold text-[#222222]">{listing.livingRooms}</p>
                  <p className="text-xs text-[#717171]">غرف معيشة</p>
                </div>
              )}
            </div>
          )}

          {/* Description */}
          {listing.description && (
            <>
              <hr className="border-gray-100" />
              <DescriptionClient text={listing.description} />
            </>
          )}

          {/* Features */}
          {enabledFeatures.length > 0 && (
            <>
              <hr className="border-gray-100" />
              <div>
                <h2 className="text-lg font-bold text-[#222222] mb-4">المميزات</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {enabledFeatures.map(([key]) => (
                    <div
                      key={key}
                      className="flex items-center gap-2.5 bg-[#F9F9F9] rounded-xl px-3 py-2.5"
                    >
                      <span className="text-lg">{FEATURE_ICONS[key] ?? "✓"}</span>
                      <span className="text-sm text-[#222222] font-medium">
                        {FEATURE_LABELS[key] ?? key}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Map */}
          {listing.lat && listing.lng && (
            <>
              <hr className="border-gray-100" />
              <div>
                <h2 className="text-lg font-bold text-[#222222] mb-4">الموقع</h2>
                <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                  <iframe
                    src={`https://maps.google.com/maps?q=${listing.lat},${listing.lng}&z=15&output=embed`}
                    width="100%"
                    height="280"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="موقع العقار"
                  />
                </div>
                <p className="text-sm text-[#717171] mt-2 flex items-center gap-1">
                  <MapPin size={13} />
                  {listing.city}{listing.district ? ` · ${listing.district}` : ""}
                </p>
              </div>
            </>
          )}

          {/* Owner card */}
          {listing.owner && (
            <>
              <hr className="border-gray-100" />
              <div>
                <h2 className="text-lg font-bold text-[#222222] mb-4">المعلن</h2>
                <div className="flex items-center gap-4 bg-[#F9F9F9] rounded-2xl p-5">
                  <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-gray-200 shrink-0">
                    {listing.owner.photo ? (
                      <Image
                        src={listing.owner.photo}
                        alt={listing.owner.name ?? "Owner"}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl text-gray-400">
                        👤
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-[#222222] text-base">
                      {listing.owner.name ?? "المالك"}
                    </p>
                    {listing.owner.rating !== undefined && (
                      <div className="flex items-center gap-1 mt-0.5">
                        <Star size={13} className="text-yellow-400 fill-yellow-400" />
                        <span className="text-sm text-[#717171]">
                          {listing.owner.rating.toFixed(1)}
                          {listing.owner.reviewCount !== undefined && (
                            <span className="text-xs"> ({listing.owner.reviewCount})</span>
                          )}
                        </span>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-x-4 gap-y-0.5 mt-1 text-xs text-gray-400">
                      {listing.owner.lastActive && (
                        <span>آخر ظهور: {timeAgo(listing.owner.lastActive)}</span>
                      )}
                      {listing.owner.memberSince && (
                        <span>عضو منذ: {new Date(listing.owner.memberSince).getFullYear()}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Desktop contact buttons */}
          <div className="hidden sm:flex gap-3 pt-4">
            {ownerPhone && (
              <>
                <a
                  href={`https://wa.me/${ownerPhone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-3.5 rounded-2xl transition-colors"
                >
                  <MessageCircle size={18} />
                  واتساب
                </a>
                <a
                  href={`tel:${ownerPhone}`}
                  className="flex-1 flex items-center justify-center gap-2 bg-[#F5A623] hover:bg-[#E09400] text-white font-bold py-3.5 rounded-2xl transition-colors"
                >
                  <Phone size={18} />
                  اتصال
                </a>
              </>
            )}
            <div className="flex-1">
              <OpenInApp listingId={id} />
            </div>
          </div>

        </div>
      </main>

      {/* Mobile fixed bottom bar */}
      <div className="fixed bottom-0 start-0 end-0 z-40 bg-white border-t border-gray-100 shadow-lg px-4 py-3 sm:hidden">
        <div className="flex gap-2 max-w-lg mx-auto">
          {ownerPhone && (
            <>
              <a
                href={`https://wa.me/${ownerPhone.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-3.5 rounded-2xl transition-colors"
              >
                <MessageCircle size={18} />
                واتساب
              </a>
              <a
                href={`tel:${ownerPhone}`}
                className="flex-1 flex items-center justify-center gap-2 bg-[#F5A623] hover:bg-[#E09400] text-white font-bold py-3.5 rounded-2xl transition-colors"
              >
                <Phone size={18} />
                اتصال
              </a>
            </>
          )}
          <div className={ownerPhone ? "w-12 shrink-0" : "flex-1"}>
            <OpenInApp listingId={id} />
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
