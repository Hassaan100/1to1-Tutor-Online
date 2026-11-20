"use client";

import Image from "next/image";
import { toast } from "sonner";
import {
  FiBookOpen,
  FiFileText,
  FiVideo,
  FiBook,
  FiUserPlus,
} from "react-icons/fi";
import { useEffect, useMemo, useState } from "react";
import {
  useGetCurriculumResourcesQuery,
  useSubmitEnrollmentMutation,
} from "@/store/api/apiSlice";
import {
  curriculumBreakdownOptions,
  type CountryCurriculum,
  type CurriculumSubject,
} from "@/components/curriculum/countries";

type Tab =
  | "full"
  | "breakdown"
  | "enrollment"
  | "books"
  | "past-papers"
  | "videos";

type Resource = {
  _id: string;
  title: string;
  description?: string;
  kind: "pdf" | "book" | "video";
  url: string;
  coverUrl?: string;
  reviews: {
    name: string;
    rating: number;
    comment: string;
    createdAt: string;
  }[];
};

export default function CurriculumWorkspace({
  country,
  subject,
  level,
}: {
  country: CountryCurriculum;
  subject: CurriculumSubject;
  level: string;
}) {
  const [tab, setTab] = useState<Tab>("full");
  const [topic, setTopic] = useState("");
  const [breakdown, setBreakdown] = useState("");
  const {
    data: fetchedResources = [],
    isLoading: loading,
    isError: hasResourceError,
  } = useGetCurriculumResourcesQuery({
    country: country.code,
    subject: subject.slug,
    level,
  });

  const [resources, setResources] = useState<Resource[]>([]);
  const [selected, setSelected] = useState<Resource | null>(null);
  const [review, setReview] = useState({
    name: "",
    rating: 0,
    comment: "",
  });
  const [error, setError] = useState("");
  const [submitEnrollmentMutation, { isLoading: submittingEnrollment }] =
    useSubmitEnrollmentMutation();

  const groups: { title: string; items: string[] }[] = [
    {
      title: "Core Curriculum Units",
      items: ["Foundational Concepts", "Key Principles", "Practice Exercises", "Assessment Revision"],
    },
  ];

  useEffect(() => {
    if (fetchedResources && Array.isArray(fetchedResources)) {
      setResources(fetchedResources);
    }
  }, [fetchedResources]);

  useEffect(() => {
    if (hasResourceError) {
      setError("Resources could not be loaded right now.");
    }
  }, [hasResourceError]);

  const books = useMemo(
    () => resources.filter((item) => item.kind === "book"),
    [resources],
  );

  const papers = useMemo(
    () => resources.filter((item) => item.kind === "pdf"),
    [resources],
  );

  const videos = useMemo(
    () => resources.filter((item) => item.kind === "video"),
    [resources],
  );

  const average = (item: Resource) =>
    item.reviews.length
      ? (
          item.reviews.reduce((sum, reviewItem) => sum + reviewItem.rating, 0) /
          item.reviews.length
        ).toFixed(1)
      : "0";

  const embed = (url: string) => {
    const match = url.match(/(?:youtu\.be\/|v=)([\w-]{11})/);

    return match ? `https://www.youtube.com/embed/${match[1]}` : url;
  };

  const getPdfViewerUrl = (url: string) => {
    const match = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);

    if (match?.[1]) {
      const fileId = match[1];

      return `https://drive.google.com/file/d/${encodeURIComponent(fileId)}/preview?embedded=true`;
    }

    // Only load https links in the viewer (blocks javascript:, data:, http:)
    try {
      return new URL(url).protocol === "https:" ? url : "about:blank";
    } catch {
      return "about:blank";
    }
  };

  const list =
    tab === "books" ? books : tab === "past-papers" ? papers : videos;

  const saveReview = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!selected || selected.kind === "video" || review.rating === 0) {
      return;
    }

    const response = await fetch(
      `/api/curriculum-resources/${selected._id}/reviews`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(review),
      },
    );

    const updated = response.ok
      ? ((await response.json()) as Resource)
      : {
          ...selected,
          reviews: [
            ...selected.reviews,
            {
              ...review,
              createdAt: new Date().toISOString(),
            },
          ],
        };

    setResources((items) =>
      items.map((item) => (item._id === updated._id ? updated : item)),
    );

    setSelected(updated);

    setReview({
      name: "",
      rating: 0,
      comment: "",
    });
  };

  const handleEnrollmentClick = () => {
    if (!topic || !breakdown) {
      // Toast

      toast.error("Please select a curriculum and breakdown first.");

      return;
    }

    setTab("enrollment");
  };

  const handleEnrollmentSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!topic || !breakdown) {
      toast.error("Please select a curriculum and breakdown first.");

      return;
    }

    const form = event.currentTarget;

    const formData = new FormData(form);

    const studentName = String(formData.get("studentName") || "").trim();

    const email = String(formData.get("email") || "").trim();

    if (!studentName || !email) {
      toast.error("Please fill in all required fields.");

      return;
    }

    try {
      await submitEnrollmentMutation({
        country: country.name,
        subject: subject.title,
        level,
        topic,
        breakdown,
        studentName,
        email,
      }).unwrap();

      toast.success("Enrollment submitted successfully!");

      form.reset();
    } catch (error) {
      console.error("Enrollment submission error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <main className="curriculum-workspace-page">
      <div className="curriculum-workspace-shell">
        {/* Header */}
        <header className="curriculum-workspace-header p-10! px-18!">
          <div className="curriculum-workspace-identity">
            <Image
              src={country.flagImage}
              alt={`${country.name} flag`}
              width={48}
              height={32}
              unoptimized
            />

            <div className="text-white!">
              <span className="text-white!">{country.name} curriculum</span>

              <h1 className="text-white!">
                {level} {subject.title}
              </h1>
            </div>
          </div>

          <div className="curriculum-workspace-meta">
            <span className="curriculum-workspace-pill">
              {country.systemLabel} {level}
            </span>

            <span className="curriculum-workspace-pill is-soft">
              {groups.length} learning topics
            </span>
          </div>
        </header>

        <div className="curriculum-workspace-layout">
          {/* Sidebar */}
          <aside className="curriculum-resource-rail">
            <div className="curriculum-resource-title">
              <div>
                <strong className="font-bold! text-white! text-[20px]!">
                  {subject.title}
                </strong>

                <small className="text-[12px]!">{level} resources</small>
              </div>
            </div>

            <nav aria-label="Subject resources" className="flex flex-col gap-2">
              {(
                [
                  "full",
                  "enrollment",
                  "books",
                  "past-papers",
                  "videos",
                ] as const
              ).map((item) => (
                <button
                  key={item}
                  type="button"
                  className={
                    item === "full"
                      ? tab === "full" || tab === "breakdown"
                        ? "is-active"
                        : ""
                      : tab === item
                        ? "is-active"
                        : ""
                  }
                  onClick={() => {
                    if (item === "enrollment") {
                      handleEnrollmentClick();
                    } else {
                      setTab(item);
                    }
                  }}
                >
                  <span className="flex items-center gap-2">
                    {item === "full" ? (
                      <>
                        <FiBookOpen size={15} />
                        <span>Curriculum</span>
                      </>
                    ) : item === "past-papers" ? (
                      <>
                        <FiFileText size={15} />
                        <span>Past papers</span>
                      </>
                    ) : item === "videos" ? (
                      <>
                        <FiVideo size={15} />
                        <span>Videos</span>
                      </>
                    ) : item === "books" ? (
                      <>
                        <FiBook size={15} />
                        <span>Books</span>
                      </>
                    ) : (
                      <>
                        <FiUserPlus size={16} />
                        <span>{item.toUpperCase()}</span>
                      </>
                    )}
                  </span>
                </button>
              ))}
            </nav>
          </aside>

          {/* Main Content */}
          <section className="curriculum-workspace-content">
            {/* FULL + BREAKDOWN ONLY FOR CURRICULUM */}
            {(tab === "full" || tab === "breakdown") && (
              <div className="curriculum-workspace-tabs">
                {(["full", "breakdown"] as const).map((item) => (
                  <button
                    key={item}
                    className={tab === item ? "is-active" : ""}
                    type="button"
                    onClick={() => setTab(item)}
                  >
                    {item.toUpperCase()}
                  </button>
                ))}
              </div>
            )}

            {/* FULL CURRICULUM */}
            {tab === "full" && (
              <div className="curriculum-tab-panel">
                <div className="curriculum-content-heading">
                  <div>
                    <span className="curriculum-eyebrow">Full curriculum</span>

                    <h2>
                      {level} {subject.title}: full curriculum
                    </h2>

                    <p>
                      Explore the topics and learning goals mapped to the{" "}
                      {country.name} curriculum.
                    </p>
                  </div>
                </div>

                <div className="curriculum-topic-list">
                  {groups.map((group, index) => (
                    <div className="curriculum-topic-group" key={group.title}>
                      <div className="curriculum-topic-group-title">
                        <span className="curriculum-topic-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <strong>{group.title}</strong>
                      </div>

                      <ol>
                        {group.items.map((item) => (
                          <li key={item}>
                            <button
                              type="button"
                              onClick={() => {
                                setTopic(item);
                                setTab("breakdown");
                              }}
                            >
                              <span className="text-black! underline text-[13px]!">
                                {item}
                              </span>
                              <small className="text-black text-[13px]!">
                                Breakdown
                              </small>
                              <b>↗</b>
                            </button>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* BREAKDOWN */}
            {tab === "breakdown" && (
              <div className="curriculum-tab-panel">
                <div className="curriculum-content-heading">
                  <div>
                    <span className="curriculum-eyebrow">Breakdown</span>

                    <h2>Choose your breakdown type</h2>

                    <p>{topic}</p>
                  </div>
                </div>

                <div className="curriculum-breakdown-lines">
                  {curriculumBreakdownOptions.map((item, index) => (
                    <button
                      className="curriculum-breakdown-line"
                      type="button"
                      key={item}
                      onClick={() => {
                        setBreakdown(item);
                        setTab("enrollment");
                      }}
                    >
                      <span>{index + 1}</span>

                      <strong>{item}</strong>

                      <b>→</b>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* ENROLLMENT */}
            {tab === "enrollment" && (
              <div className="curriculum-tab-panel">
                <div className="curriculum-content-heading">
                  <div>
                    <span className="curriculum-eyebrow">Enrollment</span>

                    <h2>Start your learning journey</h2>
                  </div>
                </div>

                <form
                  className="curriculum-enrollment-form"
                  onSubmit={handleEnrollmentSubmit}
                >
                  <label>
                    Country
                    <input value={country.name} readOnly />
                  </label>

                  <label>
                    Subject
                    <input value={subject.title} readOnly />
                  </label>

                  <label>
                    Class
                    <input value={level} readOnly />
                  </label>

                  <label>
                    Topic
                    <input value={topic} readOnly />
                  </label>

                  <label>
                    Breakdown
                    <input value={breakdown} readOnly />
                  </label>

                  <label>
                    Student name
                    <input
                      required
                      placeholder="Enter student name"
                      name="studentName"
                    />
                  </label>

                  <label>
                    Email
                    <input
                      required
                      type="email"
                      placeholder="Email address"
                      name="email"
                    />
                  </label>

                  <button
                    className="curriculum-primary-action is-wide"
                    type="submit"
                    disabled={submittingEnrollment}
                  >
                    {submittingEnrollment
                      ? "Submitting..."
                      : "Submit enrollment request →"}
                  </button>
                </form>
              </div>
            )}

            {/* BOOKS / PAST PAPERS / VIDEOS */}
            {(tab === "books" || tab === "past-papers" || tab === "videos") && (
              <div className="curriculum-tab-panel">
                <div className="curriculum-content-heading">
                  <div>
                    <span className="curriculum-eyebrow">
                      {tab === "books"
                        ? "Books"
                        : tab === "past-papers"
                          ? "Past papers"
                          : "Video lessons"}
                    </span>

                    <h2>
                      {tab === "books"
                        ? "Study books and guides"
                        : tab === "past-papers"
                          ? "Practice with past papers"
                          : "Learn with video lessons"}
                    </h2>

                    <p>
                      Resources added by the admin appear here automatically.
                    </p>
                  </div>

                  <span className="curriculum-selected-context">
                    {list.length} resources
                  </span>
                </div>

                {loading && (
                  <p className="curriculum-resource-status">
                    Loading resources...
                  </p>
                )}

                {error && (
                  <p className="curriculum-resource-status is-error">{error}</p>
                )}

                {!loading && !error && (
                  <div className="curriculum-resource-grid">
                    {list.map((item) => (
                      <article
                        className="curriculum-resource-card"
                        key={item._id}
                      >
                        {item.kind === "video" ? (
                          <div className="curriculum-video-frame">
                            <iframe
                              src={embed(item.url)}
                              title={item.title}
                              loading="lazy"
                              allowFullScreen
                            />
                          </div>
                        ) : item.kind === "book" ? (
                          <div className="curriculum-book-cover ">
                            <img
                              src={
                                item.coverUrl ||
                                "https://placehold.co/600x800/062b5c/ffffff?text=Book"
                              }
                              alt={`${item.title} cover`}
                            />
                          </div>
                        ) : (
                          <div className="curriculum-pdf-icon">
                            <i className="fa-solid fa-file-pdf" />
                          </div>
                        )}

                        <div className="curriculum-resource-card-body">
                          <h3>{item.title}</h3>

                          <p>{item.description || "Curriculum resource"}</p>

                          {item.kind !== "video" && (
                            <div className="curriculum-resource-rating">
                              <span className="curriculum-stars">
                                {"★".repeat(Math.round(Number(average(item))))}

                                <span className="is-empty">
                                  {"★".repeat(
                                    5 - Math.round(Number(average(item))),
                                  )}
                                </span>
                              </span>

                              <strong>{average(item)}</strong>

                              <small>({item.reviews.length} reviews)</small>
                            </div>
                          )}

                          {item.kind !== "video" && (
                            <button
                              type="button"
                              className="curriculum-primary-action"
                              onClick={() => {
                                setSelected(item);

                                setReview({
                                  name: "",
                                  rating: 0,
                                  comment: "",
                                });
                              }}
                            >
                              {item.kind === "book"
                                ? "Open book & review →"
                                : "Open PDF & review →"}
                            </button>
                          )}
                        </div>
                      </article>
                    ))}

                    {!list.length && (
                      <p className="curriculum-resource-status">
                        No resources have been added yet.
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* RESOURCE MODAL */}
      {selected && (
        <div
          className="curriculum-resource-modal"
          role="dialog"
          aria-modal="true"
        >
          <div className="curriculum-resource-modal-inner">
            <button
              className="curriculum-modal-close"
              type="button"
              onClick={() => setSelected(null)}
            >
              ×
            </button>

            <div className="curriculum-pdf-viewer">
              <iframe
                key={selected.url}
                src={getPdfViewerUrl(selected.url)}
                title={selected.title}
                style={{
                  width: "100%",
                  height: "100%",
                  minHeight: "650px",
                  border: "0",
                  display: "block",
                }}
                allow="autoplay"
                allowFullScreen
                // Embedded page cannot redirect our site or open forms/popups on our behalf
                sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="curriculum-review-panel">
              <span className="curriculum-eyebrow">
                Review this {selected.kind === "book" ? "book" : "paper"}
              </span>

              <h2>{selected.title}</h2>

              <div className="curriculum-review-stars">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    type="button"
                    key={value}
                    className={value <= review.rating ? "is-selected" : ""}
                    onClick={() =>
                      setReview({
                        ...review,
                        rating: value,
                      })
                    }
                  >
                    ★
                  </button>
                ))}
              </div>

              <form onSubmit={(event) => void saveReview(event)}>
                <input
                  required
                  placeholder="Your name"
                  value={review.name}
                  onChange={(event) =>
                    setReview({
                      ...review,
                      name: event.target.value,
                    })
                  }
                />

                <textarea
                  required
                  rows={4}
                  placeholder="What did you think?"
                  value={review.comment}
                  onChange={(event) =>
                    setReview({
                      ...review,
                      comment: event.target.value,
                    })
                  }
                />

                <button
                  className="curriculum-primary-action"
                  disabled={!review.rating}
                >
                  Submit review
                </button>
              </form>

              {selected.reviews.map((item, index) => (
                <div
                  className="curriculum-review-list"
                  key={`${item.createdAt}-${index}`}
                >
                  <strong>{item.name}</strong>

                  <span>{"★".repeat(item.rating)}</span>

                  <p>{item.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
