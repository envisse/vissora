const timeZone = "Asia/Makassar";
const dateFormat = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "full",
  timeZone,
});
const timeFormat = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone,
});

export function formatEventDate(value: string) {
  return dateFormat.format(new Date(value));
}

export function formatEventTime(value: string) {
  return timeFormat.format(new Date(value));
}
