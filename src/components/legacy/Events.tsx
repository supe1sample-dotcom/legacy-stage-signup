import { motion } from "motion/react";
import { lazy, Suspense, useState } from "react";

import { eventConfig, type Activity, type RegistrationStatus } from "@/config/event";
import { cn } from "@/lib/utils";
import { Modal } from "./Modal";
import { Arrow, Ornament, Reveal, Section, SectionHeading } from "./primitives";
const RegistrationDialog = lazy(async () => ({
  default: (await import("./RegistrationDialog")).RegistrationDialog,
}));

const STATUS_LABEL: Record<RegistrationStatus, string> = {
  "opening-soon": "Opening Soon",
  open: "Registration Open",
  closed: "Registration Closed",
};

type Filter = "all" | "open" | "none";

const FILTERS: { id: Filter; label: string; matches: (activity: Activity) => boolean }[] = [
  { id: "all", label: "All Events", matches: () => true },
  { id: "open", label: "Open for Registration", matches: (a) => a.registration === "open" },
  { id: "none", label: "No Registration Required", matches: (a) => a.registration === null },
];

function statusText(activity: Activity) {
  return activity.registration === null
    ? "No registration required"
    : STATUS_LABEL[activity.registration];
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[8rem_minmax(0,1fr)] gap-4 border-t border-border py-3 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-ivory">{value}</dd>
    </div>
  );
}

export function Events() {
  const { activities } = eventConfig;
  const [filter, setFilter] = useState<Filter>("all");
  const [details, setDetails] = useState<Activity | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [registration, setRegistration] = useState({ key: 0, open: false, activity: "" });

  const filters = FILTERS.filter((f) => activities.some(f.matches));
  const current = FILTERS.find((f) => f.id === filter);
  const visible = current ? activities.filter(current.matches) : activities;

  const register = (activity: Activity) => {
    setDetailsOpen(false);
    setRegistration((prev) => ({ key: prev.key + 1, open: true, activity: activity.name }));
  };

  return (
    <Section id="events">
      <SectionHeading label="03 / What's On" title="“Make Your Mark.”">
        One registration form covers every activity. Registering for an activity is separate from
        your entry pass.
      </SectionHeading>

      {activities.length === 0 ? (
        <Reveal>
          <p className="mt-12 font-display text-2xl text-muted-foreground italic">
            Events will be revealed soon.
          </p>
        </Reveal>
      ) : (
        <>
          <Reveal>
            <div role="group" aria-label="Filter events" className="mt-10 flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    "relative min-h-11 border px-4 text-[0.68rem] tracking-[0.2em] uppercase transition-colors duration-200",
                    filter === f.id
                      ? "border-gold bg-burgundy text-ivory"
                      : "border-border text-muted-foreground hover:border-gold/60 hover:text-ivory",
                  )}
                >
                  {filter === f.id && (
                    <motion.span
                      layoutId="filter-line"
                      className="absolute bottom-0 inset-x-2 h-px bg-gold"
                    />
                  )}
                  {f.label}
                </button>
              ))}
            </div>
          </Reveal>

          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {visible.map((activity, index) => (
              <motion.li
                layout="position"
                transition={{ type: "spring", duration: 0.38, bounce: 0.08 }}
                key={activity.id}
              >
                <Reveal className="h-full" delay={(index % 2) * 0.08}>
                  <article className="group relative flex h-full flex-col overflow-hidden border border-gold/25 bg-linear-to-br from-burgundy/70 to-surface p-7 transition-colors duration-300 hover:border-gold sm:p-9">
                    <div aria-hidden="true" className="damask" />
                    {activity.image !== null ? (
                      <img
                        src={activity.image}
                        alt={`${activity.name} artwork`}
                        loading="lazy"
                        className="relative mb-6 aspect-video w-full object-cover"
                      />
                    ) : null}
                    <div className="relative flex flex-1 flex-col">
                      <p className="label-caps">{statusText(activity)}</p>
                      <h3 className="mt-4 font-display text-4xl text-ivory sm:text-5xl">
                        {activity.name}
                      </h3>
                      <p className="mt-2 text-xs tracking-[0.2em] text-gold uppercase">
                        {activity.participation}
                      </p>
                      <p className="mt-4 flex-1 text-sm leading-7 text-muted-foreground">
                        {activity.description}
                      </p>
                      <div className="mt-8 flex flex-col gap-3 lg:flex-row">
                        <button
                          type="button"
                          className="btn-legacy"
                          onClick={() => {
                            setDetails(activity);
                            setDetailsOpen(true);
                          }}
                        >
                          View Details <span className="sr-only">for {activity.name}</span>{" "}
                          <Arrow />
                        </button>
                        {activity.registration === "open" ? (
                          <button
                            type="button"
                            className="btn-legacy btn-legacy-solid"
                            onClick={() => register(activity)}
                          >
                            Register Now <span className="sr-only">for {activity.name}</span>
                          </button>
                        ) : null}
                      </div>
                    </div>
                  </article>
                </Reveal>
              </motion.li>
            ))}
          </ul>
        </>
      )}

      <Modal
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        title={details ? `${details.name} details` : "Event details"}
      >
        {details ? (
          <div>
            <p className="label-caps">{statusText(details)}</p>
            <h3 className="mt-3 font-display text-5xl text-ivory">{details.name}</h3>
            <Ornament className="mt-5" />
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{details.description}</p>
            <dl className="mt-6 border-b border-border">
              <DetailRow label="Participation" value={details.participation} />
              <DetailRow label="Eligibility" value={details.eligibility ?? "To be announced"} />
              <DetailRow
                label="Rules"
                value={details.rules.length > 0 ? details.rules.join(" · ") : "To be announced"}
              />
              {details.registration !== null ? (
                <DetailRow label="Deadline" value={details.deadline ?? "To be announced"} />
              ) : null}
            </dl>
            {details.registration === "open" ? (
              <button
                type="button"
                className="btn-legacy btn-legacy-solid mt-8 w-full"
                onClick={() => register(details)}
              >
                Register Now
              </button>
            ) : null}
          </div>
        ) : null}
      </Modal>

      {registration.key > 0 && (
        <Suspense
          fallback={
            <span role="status" className="fixed bottom-5 left-5 z-50 bg-background text-gold p-3">
              Opening registration…
            </span>
          }
        >
          <RegistrationDialog
            key={registration.key}
            open={registration.open}
            onOpenChange={(open) => setRegistration((prev) => ({ ...prev, open }))}
            activityName={registration.activity}
          />
        </Suspense>
      )}
    </Section>
  );
}
