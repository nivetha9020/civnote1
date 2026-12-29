import React, { useState } from 'react';
import { ISSUE_TYPES } from '../data/seedData';
import { generateRequestId, todayISO } from '../utils/storage';
import { Modal } from './BadgeHelpers';

export default function IssueReportModal({ prefillService, onSubmit, onClose }) {
  const [issueType, setIssueType] = useState(
    prefillService ? prefillService.name : ISSUE_TYPES[0].label
  );
  const [department, setDepartment] = useState(
    prefillService ? prefillService.department : ISSUE_TYPES[0].department
  );
  const [title, setTitle] = useState(
    prefillService ? `Request: ${prefillService.name}` : ''
  );
  const [location, setLocation] = useState('');
  const [priority, setPriority] = useState('Normal');
  const [notes, setNotes] = useState('');
  const [logToJournal, setLogToJournal] = useState(true);
  const [error, setError] = useState('');

  const handleTypeChange = (label) => {
    setIssueType(label);
    const match = ISSUE_TYPES.find((t) => t.label === label);
    if (match) setDepartment(match.department);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !location.trim()) {
      setError('Please provide both a brief title and a location or address.');
      return;
    }

    const request = {
      id: generateRequestId(),
      title: title.trim(),
      department,
      type: issueType,
      location: location.trim(),
      dateSubmitted: todayISO(),
      stageIndex: 0,
      priority,
      notes: notes.trim(),
    };

    onSubmit(request, logToJournal);
  };

  return (
    <Modal
      title={prefillService ? 'Start Service Request' : 'Report a Local Issue'}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="issue-form" className="btn btn-accent">
            Submit Request
          </button>
        </>
      }
    >
      <form id="issue-form" onSubmit={handleSubmit}>
        {error && (
          <div
            style={{
              background: 'var(--danger-soft)',
              color: 'var(--danger)',
              padding: '9px 12px',
              borderRadius: '8px',
              fontSize: '0.84rem',
              marginBottom: '12px',
            }}
          >
            {error}
          </div>
        )}

        {!prefillService && (
          <div className="form-group">
            <label className="form-label" htmlFor="issue-type">
              Issue Category
            </label>
            <select
              id="issue-type"
              className="form-control"
              value={issueType}
              onChange={(e) => handleTypeChange(e.target.value)}
            >
              {ISSUE_TYPES.map((t) => (
                <option key={t.id} value={t.label}>
                  {t.label} ({t.avgDays})
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="form-group">
          <label className="form-label" htmlFor="issue-title">
            Summary Title *
          </label>
          <input
            id="issue-title"
            className="form-control"
            placeholder="e.g., Large pothole near Maple Elementary crosswalk"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError('');
            }}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="issue-location">
              Location / Address *
            </label>
            <input
              id="issue-location"
              className="form-control"
              placeholder="Street intersection or address"
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
                if (error) setError('');
              }}
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="issue-priority">
              Priority
            </label>
            <select
              id="issue-priority"
              className="form-control"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="Normal">Normal</option>
              <option value="High">High (Safety Hazard)</option>
              <option value="Urgent">Urgent (Immediate)</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="issue-dept">
            Routed Department
          </label>
          <input
            id="issue-dept"
            className="form-control"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="issue-notes">
            Details & Landmarks
          </label>
          <textarea
            id="issue-notes"
            className="form-control"
            placeholder="Describe the issue, pole/asset ID if visible, or best time to inspect."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        <label
          className={`check-item ${logToJournal ? 'checked' : ''}`}
          style={{ marginTop: 6 }}
        >
          <input
            type="checkbox"
            checked={logToJournal}
            onChange={(e) => setLogToJournal(e.target.checked)}
            style={{ display: 'none' }}
          />
          <span className="check-box">{logToJournal ? '✓' : ''}</span>
          <span>Also log this request as a linked entry in my Civic Journal</span>
        </label>
      </form>
    </Modal>
  );
}
