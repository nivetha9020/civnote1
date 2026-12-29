import React, { useState } from 'react';
import {
  Calendar,
  MapPin,
  Users,
  CheckCircle2,
  BookOpen,
  Mail,
  Phone,
  Clock,
  Send,
  Vote,
} from 'lucide-react';
import { formatShortDate } from '../utils/storage';
import { Modal } from '../components/BadgeHelpers';

export default function ParticipateView({
  events,
  polls,
  reps,
  onToggleRsvp,
  onVotePoll,
  onLogEventToJournal,
  onLogRepMessage,
}) {
  const [subTab, setSubTab] = useState('events');
  const [eventFilter, setEventFilter] = useState('All');
  const [commentPoll, setCommentPoll] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [activeRep, setActiveRep] = useState(null);
  const [repSubject, setRepSubject] = useState('');
  const [repBody, setRepBody] = useState('');

  const eventTypes = ['All', 'Town Hall', 'Workshop', 'Volunteering', 'Hearing', 'Civic Education'];
  const filteredEvents = events.filter((e) => eventFilter === 'All' || e.type === eventFilter);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!repSubject.trim() || !repBody.trim()) return;
    onLogRepMessage(activeRep, repSubject.trim(), repBody.trim());
    setActiveRep(null);
    setRepSubject('');
    setRepBody('');
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-eyebrow">Take Action</div>
        <h1 className="page-title">Civic Participation</h1>
        <p className="page-subtitle">
          RSVP for local meetings, vote in community polls, and reach your elected representatives.
        </p>
      </div>

      <div className="segmented">
        <button
          className={`seg-btn ${subTab === 'events' ? 'active' : ''}`}
          onClick={() => setSubTab('events')}
        >
          Events ({events.length})
        </button>
        <button
          className={`seg-btn ${subTab === 'polls' ? 'active' : ''}`}
          onClick={() => setSubTab('polls')}
        >
          Polls ({polls.length})
        </button>
        <button
          className={`seg-btn ${subTab === 'reps' ? 'active' : ''}`}
          onClick={() => setSubTab('reps')}
        >
          Representatives
        </button>
      </div>

      {subTab === 'events' && (
        <>
          <div className="chips-scroll">
            {eventTypes.map((t) => (
              <button
                key={t}
                className={`chip ${eventFilter === t ? 'active' : ''}`}
                onClick={() => setEventFilter(t)}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="entry-list">
            {filteredEvents.map((evt) => {
              const d = formatShortDate(evt.date);
              return (
                <div key={evt.id} className="card event-card">
                  <div className="date-badge">
                    <span className="date-badge-month">{d.month}</span>
                    <span className="date-badge-day">{d.day}</span>
                  </div>
                  <div className="event-body">
                    <div className="row-between" style={{ marginBottom: 4, flexWrap: 'wrap' }}>
                      <span className="badge badge-primary">{evt.type}</span>
                      <span className="small muted" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Users size={13} /> {evt.attendees + (evt.rsvp ? 1 : 0)} attending
                      </span>
                    </div>
                    <h3 className="entry-title" style={{ marginBottom: 4 }}>
                      {evt.title}
                    </h3>
                    <p className="small" style={{ color: 'var(--ink-secondary)', margin: '0 0 8px', lineHeight: 1.45 }}>
                      {evt.description}
                    </p>
                    <div className="entry-meta" style={{ marginBottom: 12 }}>
                      <span>
                        <Calendar size={13} /> {evt.time}
                      </span>
                      <span>
                        <MapPin size={13} /> {evt.location}
                      </span>
                    </div>
                    <div className="row-gap">
                      <button
                        className={`btn btn-sm ${evt.rsvp ? 'btn-sage' : 'btn-accent'}`}
                        onClick={() => onToggleRsvp(evt.id)}
                      >
                        {evt.rsvp ? (
                          <>
                            <CheckCircle2 size={14} /> Going
                          </>
                        ) : (
                          'RSVP Now'
                        )}
                      </button>
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => onLogEventToJournal(evt)}
                      >
                        <BookOpen size={14} /> Log to Journal
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {subTab === 'polls' && (
        <div className="entry-list">
          {polls.map((poll) => {
            const totalVotes = poll.options.reduce((s, o) => s + o.votes, 0);
            const hasVoted = Boolean(poll.userVote);

            return (
              <div key={poll.id} className="card">
                <div className="row-between" style={{ marginBottom: 8, flexWrap: 'wrap' }}>
                  <span className="badge badge-blue">{poll.department}</span>
                  <span className="small muted">Closes {poll.closes}</span>
                </div>
                <h3 className="entry-title" style={{ marginBottom: 4 }}>
                  {poll.title}
                </h3>
                <p className="small" style={{ color: 'var(--ink-secondary)', margin: '0 0 8px' }}>
                  {poll.question}
                </p>

                {poll.options.map((opt) => {
                  const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                  const isSelected = poll.userVote === opt.id;
                  return (
                    <button
                      key={opt.id}
                      className={`poll-option ${isSelected ? 'selected' : ''}`}
                      onClick={() => onVotePoll(poll.id, opt.id)}
                    >
                      {hasVoted && <div className="poll-fill" style={{ width: `${pct}%` }} />}
                      <div className="poll-row">
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          {isSelected && <CheckCircle2 size={14} color="var(--accent)" />}
                          {opt.label}
                        </span>
                        {hasVoted && (
                          <span style={{ fontWeight: 700, fontSize: '0.84rem' }}>{pct}%</span>
                        )}
                      </div>
                    </button>
                  );
                })}

                <div className="row-between" style={{ marginTop: 12, flexWrap: 'wrap' }}>
                  <span className="small muted" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Vote size={14} /> {totalVotes} total votes
                    {hasVoted ? ' · Vote recorded' : ' · Tap an option to vote'}
                  </span>
                  <button
                    className="link-btn"
                    onClick={() => {
                      setCommentPoll(poll);
                      setCommentText('');
                    }}
                  >
                    <BookOpen size={13} /> Save public comment
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {subTab === 'reps' && (
        <div className="grid-2">
          {reps.map((rep) => (
            <div key={rep.id} className="card">
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
                <div className="avatar" style={{ background: rep.color }}>
                  {rep.initials}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '1rem' }}>{rep.name}</div>
                  <div className="small" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                    {rep.role}
                  </div>
                  <div className="small muted">{rep.district}</div>
                </div>
              </div>

              <div className="info-kv" style={{ marginBottom: 12 }}>
                <div className="info-kv-row">
                  <Mail size={14} /> <span>{rep.email}</span>
                </div>
                <div className="info-kv-row">
                  <Phone size={14} /> <span>{rep.phone}</span>
                </div>
                <div className="info-kv-row">
                  <Clock size={14} /> <span>{rep.officeHours}</span>
                </div>
              </div>

              <div className="tag-row" style={{ marginBottom: 12, marginTop: 0 }}>
                {rep.committees.map((c) => (
                  <span key={c} className="tag-chip">
                    {c}
                  </span>
                ))}
              </div>

              <button
                className="btn btn-primary btn-sm btn-full"
                onClick={() => {
                  setActiveRep(rep);
                  setRepSubject(`District feedback from ${rep.district}`);
                  setRepBody('');
                }}
              >
                <Send size={14} /> Draft Message & Log
              </button>
            </div>
          ))}
        </div>
      )}

      {commentPoll && (
        <Modal
          title="Save Public Comment to Journal"
          onClose={() => setCommentPoll(null)}
          footer={
            <>
              <button className="btn btn-outline" onClick={() => setCommentPoll(null)}>
                Cancel
              </button>
              <button
                className="btn btn-accent"
                onClick={() => {
                  if (!commentText.trim()) return;
                  onLogRepMessage(
                    {
                      name: commentPoll.department,
                      role: 'Public Comment',
                      district: commentPoll.title,
                    },
                    `Public Comment: ${commentPoll.title}`,
                    commentText.trim(),
                    'Public Comment'
                  );
                  setCommentPoll(null);
                }}
              >
                Save to Journal
              </button>
            </>
          }
        >
          <p className="small muted" style={{ marginTop: 0 }}>
            Topic: <strong>{commentPoll.title}</strong>
          </p>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" htmlFor="poll-comment">
              Your Statement / Feedback
            </label>
            <textarea
              id="poll-comment"
              className="form-control"
              placeholder="Share your perspective on this proposal..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              autoFocus
            />
          </div>
        </Modal>
      )}

      {activeRep && (
        <Modal
          title={`Message ${activeRep.name}`}
          onClose={() => setActiveRep(null)}
          footer={
            <>
              <button className="btn btn-outline" onClick={() => setActiveRep(null)}>
                Cancel
              </button>
              <button type="submit" form="rep-msg-form" className="btn btn-accent">
                <Send size={15} /> Log Outreach
              </button>
            </>
          }
        >
          <form id="rep-msg-form" onSubmit={handleSendMessage}>
            <div className="small muted" style={{ marginBottom: 12 }}>
              To: <strong>{activeRep.email}</strong> ({activeRep.role})
              <br />
              Saving logs this message as a follow-up entry in your Civic Journal.
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="rep-subject">
                Subject
              </label>
              <input
                id="rep-subject"
                className="form-control"
                value={repSubject}
                onChange={(e) => setRepSubject(e.target.value)}
                required
              />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="rep-body">
                Message
              </label>
              <textarea
                id="rep-body"
                className="form-control"
                placeholder="Write clearly about the neighborhood issue, proposal, or request..."
                value={repBody}
                onChange={(e) => setRepBody(e.target.value)}
                required
                autoFocus
              />
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
