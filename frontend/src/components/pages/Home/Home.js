import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, BookOpen, Code, Layers, BarChart2, Video } from 'react-feather';
import classroom from './live-class.webp';
import './Home.css';

const lessons = [
  { id: 'web', topic: 'ওয়েব ডেভেলপমেন্ট', title: 'HTML দিয়ে প্রথম ওয়েব পেজ', icon: Code,
    description: 'একটি শিরোনাম আর একটি অনুচ্ছেদ থেকে পেজের কাঠামো চিনুন।' },
  { id: 'design', topic: 'ডিজাইন', title: 'আলো দিয়ে রং তৈরি', icon: Layers,
    description: 'লাল, সবুজ আর নীল আলো মিশিয়ে দেখুন পর্দায় রং কীভাবে বদলায়।' },
  { id: 'data', topic: 'ডেটা অ্যানালিসিস', title: 'তিনটি মান থেকে গড় বের করুন', icon: BarChart2,
    description: 'একটি ছোট উদাহরণে সংখ্যার যোগফল আর গড়ের সম্পর্ক দেখুন।' }
];
const lights = ['লাল', 'সবুজ', 'নীল'];
const mixNames = ['কালো', 'লাল', 'সবুজ', 'হলুদ', 'নীল', 'ম্যাজেন্টা', 'সায়ান', 'সাদা'];

function LightMix() {
  const [mask, setMask] = useState(3);
  const hex = '#' + lights.map((_, index) => (mask & (1 << index)) ? 'FF' : '00').join('');
  return <div className="mix-demo">
    <p>সুইচগুলো চাপুন। তিনটি আলো একসঙ্গে জ্বললে কী হয়?</p>
    <div className="mix-switches" role="group" aria-label="আলোর সুইচ">{lights.map((light, i) =>
      <button type="button" key={light} aria-pressed={Boolean(mask & (1 << i))}
        onClick={() => setMask(current => current ^ (1 << i))}>{light}</button>)}</div>
    <output aria-live="polite"><i aria-hidden="true" style={{backgroundColor:hex}} />{mixNames[mask]} <code>{hex}</code></output>
  </div>;
}

function LessonBody({ id }) {
  if (id === 'design') return <LightMix />;
  if (id === 'web') return <div><p><code>&lt;h1&gt;</code> দিয়ে প্রধান শিরোনাম আর <code>&lt;p&gt;</code> দিয়ে অনুচ্ছেদ লেখা হয়।</p>
    <pre><code>{'<h1>আমার প্রথম পেজ</h1>\n<p>আজ আমি HTML শিখছি।</p>'}</code></pre></div>;
  return <div><p>তিন দিনে আপনি ১০, ২০ ও ৩০ মিনিট পড়েছেন। দৈনিক গড় জানতে মোট মিনিটকে দিনের সংখ্যা দিয়ে ভাগ করুন।</p>
    <p className="mean-example">(১০ + ২০ + ৩০) ÷ ৩ = <strong>২০ মিনিট</strong></p></div>;
}

function LessonCover({ id }) {
  return <div className={'lesson-cover cover-' + id} aria-hidden="true">
    {id === 'web' && <><span className="cover-sub">WEB DEVELOPMENT</span><strong>&lt;html&gt;</strong><i className="code-lines" /></>}
    {id === 'design' && <><span className="cover-sub">COLOUR THEORY</span><i className="colour-wheels"><b /><b /><b /></i></>}
    {id === 'data' && <><span className="cover-sub">DATA ANALYSIS</span><span className="data-bars"><i /><i /><i /></span><strong>x̄</strong></>}
  </div>;
}

export default function Home() {
  const [topic, setTopic] = useState('all');
  const visible = topic === 'all' ? lessons : lessons.filter(item => item.id === topic);
  return (
    <div className="nexted-home" lang="bn">
      <header className="nexted-banner">
        <div className="banner-copy">
          <h1>ঘরে বসেই <span>লাইভ ক্লাস</span></h1>
          <p>শিক্ষকের সঙ্গে শিখুন, পরে ভিডিও পাঠ দেখে ঝালিয়ে নিন। ওয়েব, ডিজাইন আর ডেটার ছোট্ট একটি পাঠ আজই করে দেখুন।</p>
          <div className="nexted-actions">
            <Link to="/signup" className="nexted-primary">শেখা শুরু করুন <ArrowRight size={18} aria-hidden="true" /></Link>
            <a href="#sample-lessons">নমুনা পাঠ দেখুন <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
          <div className="banner-formats"><span><Video size={16} /> লাইভ ক্লাস</span><span><BookOpen size={16} /> ভিডিও পাঠ</span></div>
        </div>
        <img className="classroom-photo" src={classroom} width="1100" height="619" alt="ল্যাপটপে অনলাইন ক্লাস দেখে খাতায় নোট নিচ্ছেন একজন শিক্ষার্থী" />
      </header>
      <section id="sample-lessons" className="sample-library" aria-labelledby="library-title">
        <div className="library-title"><div><h2 id="library-title">বিনামূল্যে নমুনা পাঠ</h2><p>অ্যাকাউন্ট ছাড়াই পছন্দের বিষয়টি খুলে দেখুন।</p></div>
          <Link to="/student-dashboard">শিক্ষার্থীর ড্যাশবোর্ড <ArrowRight size={16} /></Link></div>
        <div className="topic-filters" role="group" aria-label="বিষয় বেছে নিন">
          <button type="button" aria-pressed={topic === 'all'} onClick={() => setTopic('all')}>সব পাঠ</button>
          {lessons.map(({id,topic:label,icon:Icon}) => <button type="button" key={id} aria-pressed={topic === id} onClick={() => setTopic(id)}><Icon size={16} aria-hidden="true" />{label}</button>)}
        </div>
        <div className="lesson-shelf">{visible.map(lesson => (
          <article key={lesson.id} className="lesson-card">
            <LessonCover id={lesson.id} />
            <div className="lesson-info"><h3>{lesson.title}</h3><p>{lesson.description}</p></div>
            <details><summary><span className="open-label">পাঠ খুলুন</span><span className="close-label">পাঠ বন্ধ করুন</span><ArrowDown size={16} /></summary>
              <div className="lesson-body"><LessonBody id={lesson.id} /></div>
            </details>
          </article>
        ))}</div>
      </section>
      <div className="teaching-link"><div><h2>কোর্স শেখাতে চান?</h2><p>পাঠ সাজান এবং নিজের লাইভ ক্লাসের সময় ঠিক করুন।</p></div>
        <Link to="/signup?role=teacher">শিক্ষক হিসেবে শুরু করুন <ArrowRight size={16} /></Link></div>
    </div>
  );
}
