import { RESUME_FALLBACK_ABOUT } from "@data/profile/resume-fallback";
import type { AboutProfile, ContactChannel } from "@models/profile/profile";

/**
 * Merges a Sanity About profile with authoritative resume fallback values when fields are empty.
 */
export function mergeAboutWithFallback(sanityAbout: AboutProfile | null): AboutProfile {
  if (!sanityAbout) {
    return RESUME_FALLBACK_ABOUT;
  }

  return {
    fullName: sanityAbout.fullName || RESUME_FALLBACK_ABOUT.fullName,
    headline: sanityAbout.headline || RESUME_FALLBACK_ABOUT.headline,
    location: sanityAbout.location || RESUME_FALLBACK_ABOUT.location,
    experienceYears: sanityAbout.experienceYears || RESUME_FALLBACK_ABOUT.experienceYears,
    portraitImageUrl: sanityAbout.portraitImageUrl,
    portraitImageAlt: sanityAbout.portraitImageAlt,
    bioParagraphs:
      sanityAbout.bioParagraphs.length > 0
        ? sanityAbout.bioParagraphs
        : RESUME_FALLBACK_ABOUT.bioParagraphs,
    education: sanityAbout.education || RESUME_FALLBACK_ABOUT.education,
    languages: sanityAbout.languages || RESUME_FALLBACK_ABOUT.languages,
    skillGroups:
      sanityAbout.skillGroups.length > 0
        ? sanityAbout.skillGroups
        : RESUME_FALLBACK_ABOUT.skillGroups,
    certifications:
      sanityAbout.certifications.length > 0
        ? sanityAbout.certifications
        : RESUME_FALLBACK_ABOUT.certifications,
  };
}

/**
 * Normalizes tel: phone contact channels into direct WhatsApp links so clicking
 * opens WhatsApp instead of the operating system Phone dialer.
 */
export function normalizeContactChannel(channel: ContactChannel): ContactChannel {
  const isPhoneLink =
    channel.href.toLowerCase().startsWith("tel:") ||
    /phone|whatsapp/i.test(channel.label);

  if (!isPhoneLink) {
    return channel;
  }

  const digits = (
    channel.href.startsWith("tel:") ? channel.href : channel.value
  ).replaceAll(/\D/g, "");

  if (!digits) {
    return channel;
  }

  return {
    ...channel,
    label: "WhatsApp",
    href: `https://wa.me/${digits}`,
    isExternal: true,
  };
}
