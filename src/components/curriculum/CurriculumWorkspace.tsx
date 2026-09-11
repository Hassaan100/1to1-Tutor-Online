"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  curriculumBreakdownOptions,
  type CountryCurriculum,
  type CurriculumSubject,
} from "@/components/curriculum/countries";

type WorkspaceTab = "full" | "breakdown" | "enrollment";

interface CurriculumWorkspaceProps {
  country: CountryCurriculum;
  subject: CurriculumSubject;
  level: string;
}

export default function CurriculumWorkspace({ country, subject, level }: CurriculumWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("full");
  const [selectedTopic, setSelectedTopic] = useState<string>("");
  const [selectedBreakdown, setSelectedBreakdown] = useState<string>("");

  const topicGroups = subject.curriculumTopics ?? subject.worksheetTopics.map((topic) => ({
    title: topic,
    items: [`${topic} worksheets`, `${topic} practice`, `${topic} review`],
  }));

  const openBreakdown = (topic: string) => {
    setSelectedTopic(topic);
    setActiveTab("breakdown");
  };

  const chooseBreakdown = (breakdown: string) => {
    setSelectedBreakdown(breakdown);
    setActiveTab("enrollment");
  };
  const activities = topicGroups.map((topic, index) => ({
    title: topic.title,
    detail: index % 2 === 0
      ? `Core ${subject.title.toLowerCase()} practice for ${level.toLowerCase()} learners.`
      : `Build confidence with ${topic.title.toLowerCase()} through guided activities.`,
  }));

  return (
    <main className="curriculum-workspace-page">
      <div className="curriculum-workspace-shell">
        <div className="curriculum-workspace-breadcrumb">
          <Link href="/curriculum">Curriculum</Link><span>›</span>
          <Link href={`/curriculum/${country.code}`}>{country.name}</Link><span>›</span>
          <span>{subject.title}</span>
        </div>

        <header className="curriculum-workspace-header">
          <div className="curriculum-workspace-identity">
            <Image src={country.flagImage} alt={`${country.name} flag`} width={48} height={32} unoptimized />
            <div>
              <span>{country.name} curriculum</span>
              <h1>{level} {subject.title}</h1>
            </div>
          </div>
          <div className="curriculum-workspace-meta">
            <span className="curriculum-workspace-pill">{country.systemLabel} {level}</span>
            <span className="curriculum-workspace-pill is-soft">{activities.length} learning topics</span>
          </div>
        </header>

        <div className="curriculum-workspace-layout">
          <aside className="curriculum-resource-rail">
            <div className="curriculum-resource-title">
              <span className="curriculum-resource-icon">✦</span>
              <div><strong>{subject.title}</strong><small>{level} resources</small></div>
            </div>
            <nav aria-label="Subject resources">
              <button className={activeTab === "full" ? "is-active" : ""} type="button" onClick={() => setActiveTab("full")}><span>▦</span>Curriculum</button>
              <button className={activeTab === "breakdown" ? "is-active" : ""} type="button" onClick={() => setActiveTab("breakdown")}><span>☷</span>Breakdown</button>
              <button className={activeTab === "enrollment" ? "is-active" : ""} type="button" onClick={() => setActiveTab("enrollment")}><span>♙</span>Enrollment</button>
              <Link href="#books"><span>▤</span>Books</Link>
              <Link href="#quizzes"><span>✓</span>Quizzes</Link>
              <Link href="#past-papers"><span>▣</span>Past papers</Link>
            </nav>
            <Link className="curriculum-resource-help" href="/contact?trial=true">
              <small>Need extra support?</small><strong>Book a free trial →</strong>
            </Link>
          </aside>

          <section className="curriculum-workspace-content">
            <div className="curriculum-workspace-tabs" role="tablist" aria-label="Curriculum sections">
              <button className={activeTab === "full" ? "is-active" : ""} type="button" role="tab" aria-selected={activeTab === "full"} onClick={() => setActiveTab("full")}>Full curriculum</button>
              <button className={activeTab === "breakdown" ? "is-active" : ""} type="button" role="tab" aria-selected={activeTab === "breakdown"} onClick={() => setActiveTab("breakdown")}>Breakdown</button>
            </div>

            {activeTab === "full" && (
              <div className="curriculum-tab-panel">
                <div className="curriculum-content-heading">
                  <div>
                    <span className="curriculum-eyebrow">Full curriculum</span>
                    <h2>{level} {subject.title}: full curriculum</h2>
                    <p>Explore the topics and learning goals mapped to the {country.name} {country.systemLabel.toLowerCase()} system.</p>
                  </div>
                  <span className="curriculum-selected-context">{country.name} · {level}</span>
                </div>
                <div className="curriculum-topic-list">
                  {topicGroups.map((topic, index) => (
                    <div className="curriculum-topic-group" key={topic.title}>
                      <div className="curriculum-topic-group-title">
                        <span className="curriculum-topic-number">{String(index + 1).padStart(2, "0")}</span>
                        <strong>{topic.title}</strong>
                      </div>
                      <ol>
                        {topic.items.map((item) => (
                          <li key={item}>
                            <button type="button" onClick={() => openBreakdown(item)}>
                              <span>{item}</span><small>worksheet</small><b>↗</b>
                            </button>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "breakdown" && (
              <div className="curriculum-tab-panel">
                  <div className="curriculum-content-heading">
                  <div>
                    <span className="curriculum-eyebrow">Breakdown</span>
                    <h2>Choose your breakdown type</h2>
                    <p>{selectedTopic} · {level} {subject.title}</p>
                  </div>
                </div>
                <div className="curriculum-breakdown-lines">
                  {curriculumBreakdownOptions.map((breakdown, index) => (
                    <button type="button" className="curriculum-breakdown-line" key={breakdown} onClick={() => chooseBreakdown(breakdown)}>
                      <span>{index + 1}</span><strong>{breakdown}</strong><b>→</b>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "enrollment" && (
              <div className="curriculum-tab-panel">
                <div className="curriculum-content-heading">
                  <div>
                    <span className="curriculum-eyebrow">Enrollment</span>
                    <h2>Start your learning journey</h2>
                    <p>Tell us about the learner and our team will help you get started with the selected curriculum.</p>
                  </div>
                </div>
                <form className="curriculum-enrollment-form" onSubmit={(event) => event.preventDefault()}>
                  <label>Country<input value={country.name} readOnly /></label>
                  <label>Subject<input value={subject.title} readOnly /></label>
                  <label>Class / {country.systemLabel}<input value={level} readOnly /></label>
                  <label>Topic<input value={selectedTopic} placeholder="Select a topic first" readOnly required /></label>
                  <label>Breakdown type<input value={selectedBreakdown} placeholder="Select a breakdown first" readOnly required /></label>
                  <label>Student name<input placeholder="Enter student name" required /></label>
                  <label>Email address<input type="email" placeholder="Enter email address" required /></label>
                  <label>Phone number<input placeholder="Enter phone number" /></label>
                  <label className="is-wide">Tell us what support you need<textarea rows={4} placeholder="Share any goals, topics, or questions" /></label>
                  <button className="curriculum-primary-action is-wide" type="submit">Submit enrollment request →</button>
                </form>
              </div>
            )}

            <div className="curriculum-resource-notes" id="books">
              <div><span className="curriculum-notes-icon">▤</span><strong>Books & printable practice</strong></div>
              <p>Pair this pathway with worksheets, books, quizzes, and past papers as they are added by the admin.</p>
              <Link href={`/curriculum/${country.code}/worksheets/${subject.slug}`}>View all {subject.title} resources →</Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
