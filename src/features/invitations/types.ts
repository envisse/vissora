import type { InvitationAudio } from "./audio";

export type InvitationPerson = {
  name: string;
  fullName: string;
  family: string;
  photo: string;
  profileUrl?: string;
};

export type InvitationEvent = {
  title: string;
  startsAt: string;
  endsAt: string;
  venue: string;
  address: string;
  mapsUrl?: string;
};

export type InvitationPhoto = {
  src: string;
  alt: string;
};

export type Rsvp = {
  name: string;
  attendance: "attending" | "not-attending";
  guestCount: number;
  message: string;
};

export type Wish = Pick<Rsvp, "name" | "message" | "attendance"> & {
  id: string;
};

export type InvitationData = {
  bride: InvitationPerson;
  groom: InvitationPerson;
  cover: { portrait: string; landscape: string };
  closing: { portrait: string; landscape: string };
  decoration: string;
  music?: string;
  audio?: InvitationAudio;
  quote: { text: string; attribution: string };
  events: [InvitationEvent, ...InvitationEvent[]];
  hosts: { bride: string[]; groom: string[] };
  gallery: InvitationPhoto[];
  wishes: Wish[];
};
