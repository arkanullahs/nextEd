import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'react-feather';
import './Home.css';

const lessons = [
  { id: 'html', title: 'HTML', subject: 'Web development' },
  { id: 'rgb', title: 'RGB', subject: 'Colour theory' },
  { id: 'mean', title: 'Mean', subject: 'Data analysis' }
];
const lights = ['লাল', 'সবুজ', 'নীল'];
const colours = ['কালো', 'লাল', 'সবুজ', 'হলুদ', 'নীল', 'ম্যাজেন্টা', 'সায়ান', 'সাদা'];

function HtmlLesson() {
  const [heading, setHeading] = useState('Hello, Dhaka!');
  return <>
    <label className="notebook-prompt" htmlFor="sample-heading" lang="bn">শিরোনামটি বদলে দেখুন</label>
    <div className="code-line"><code>&lt;h1&gt;</code><input id="sample-heading" value={heading} maxLength={40}
      onChange={event => setHeading(event.target.value)} autoComplete="off" spellCheck={false} /><code>&lt;/h1&gt;</code></div>
    <div className="page-preview"><span>Page preview</span><output htmlFor="sample-heading" dir="auto">{heading}</output></div>
  </>;
}

function ColourLesson() {
  const [mask, setMask] = useState(3);
  const hex = '#' + lights.map((_, index) => (mask & (1 << index)) ? 'FF' : '00').join('');
  return <div lang="bn">
    <p className="notebook-prompt">সুইচ টিপে আলোর রং মেশান</p>
    <div className="mix-switches" role="group" aria-label="আলোর সুইচ">{lights.map((light, i) =>
      <button type="button" key={light} aria-pressed={Boolean(mask & (1 << i))}
        onClick={() => setMask(current => current ^ (1 << i))}>{light}</button>)}</div>
    <div className="page-preview"><span>মিশ্র রং</span><output className="colour-result" aria-live="polite">
      <i aria-hidden="true" style={{backgroundColor:hex}} />{colours[mask]} <code>{hex}</code></output></div>
  </div>;
}

function MeanLesson() {
  const [minutes, setMinutes] = useState(30);
  const mean = ((10 + 20 + minutes) / 3).toLocaleString('bn-BD', {maximumFractionDigits:1});
  return <div lang="bn">
    <label htmlFor="sample-minutes" className="notebook-prompt">তৃতীয় দিনে কত মিনিট পড়েছেন?</label>
    <div className="sample-range"><input id="sample-minutes" type="range" min="0" max="60" step="3" value={minutes}
      onChange={event => setMinutes(Number(event.target.value))} /><span>{minutes.toLocaleString('bn-BD')} মিনিট</span></div>
    <div className="page-preview"><span>তিন দিনের দৈনিক গড়</span>
      <output htmlFor="sample-minutes">{mean} মিনিট</output><small>(১০ + ২০ + {minutes.toLocaleString('bn-BD')}) ÷ ৩</small></div>
  </div>;
}

export default function Home() {
  const [lesson, setLesson] = useState(lessons[0]);
  return <div className="nexted-home">
    <header className="nexted-banner">
      <div className="banner-copy">
        <h1>Your online<br />classroom<span>.</span></h1>
        <p>Join your teacher live, then pick up where you left off with video lessons in your course dashboard.</p>
        <div className="nexted-actions">
          <Link className="nexted-primary" to="/signup">Join as a student <ArrowRight size={18} aria-hidden="true" /></Link>
          <Link className="text-link" to="/login">Log in</Link>
        </div>
      </div>
      <section className="lesson-notebook" id="sample-lessons" aria-labelledby="sample-title">
        <div className="notebook-head"><h2 id="sample-title">Lesson notebook</h2><span lang="bn">নমুনা পাঠ</span></div>
        <div className="lesson-picker" role="group" aria-label="Choose a sample lesson">
          {lessons.map(item => <button type="button" key={item.id} aria-pressed={item.id === lesson.id}
            aria-controls="lesson-page" onClick={() => setLesson(item)}>{item.title}</button>)}
        </div>
        <div className="notebook-page" id="lesson-page" aria-label={lesson.subject}>
          {lesson.id === 'html' && <HtmlLesson />}
          {lesson.id === 'rgb' && <ColourLesson />}
          {lesson.id === 'mean' && <MeanLesson />}
        </div>
      </section>
    </header>
    <section className="workspace-links" aria-label="Classroom access">
      <div><h2>For students</h2><p>Browse courses, revisit lessons and join your next live class.</p>
        <Link className="text-link" to="/student-dashboard">Open student dashboard <ArrowRight size={16} aria-hidden="true" /></Link></div>
      <div><h2>For teachers</h2><p>Build a course, add video lessons and schedule live classes.</p>
        <Link className="text-link" to="/signup?role=teacher">Create a teacher account <ArrowRight size={16} aria-hidden="true" /></Link></div>
    </section>
  </div>;
}
