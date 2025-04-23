import React from "react";
import "./Description.css";

export default function Ielts() {
 

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">IELTS</h1>
        <div className="desc-content">
          <p className="desc-text left">
            <h1>IELTS - International English Language Testing System</h1>

            <h2>✍️ IELTS Syllabus Overview</h2>
            <p>
              The IELTS (International English Language Testing System) is
              divided into 4 sections:
            </p>
            <ul>
              <li>Listening (Same for Academic & General)</li>
              <li>Reading (Different for Academic & General)</li>
              <li>Writing (Different for Academic & General)</li>
              <li>Speaking (Same for Academic & General)</li>
            </ul>

            <h3>1. 🎧 Listening (30 minutes)</h3>
            <ul>
              <li>4 sections, 40 questions total</li>
              <li>
                Types of tasks:
                <ul>
                  <li>Multiple choice</li>
                  <li>Matching</li>
                  <li>Plan/map/diagram labeling</li>
                  <li>Form/note/table/flow-chart/summary completion</li>
                  <li>Sentence completion</li>
                </ul>
              </li>
            </ul>

            <h3>2. 📖 Reading (60 minutes)</h3>

            <h4>Academic</h4>
            <ul>
              <li>3 long texts from books, journals, magazines, newspapers</li>
              <li>Analytical and factual content</li>
              <li>
                Tasks include:
                <ul>
                  <li>Multiple choice</li>
                  <li>Identifying information (True/False/Not Given)</li>
                  <li>Matching headings</li>
                  <li>Sentence completion</li>
                  <li>Short-answer questions</li>
                </ul>
              </li>
            </ul>

            <h4>General Training</h4>
            <ul>
              <li>
                3 sections:
                <ol>
                  <li>Everyday topics (e.g., advertisements, notices)</li>
                  <li>Work-related (e.g., job descriptions, contracts)</li>
                  <li>
                    General reading (e.g., newspaper articles, magazine pieces)
                  </li>
                </ol>
              </li>
            </ul>

            <h3>3. ✍️ Writing (60 minutes)</h3>

            <h4>Academic</h4>
            <ul>
              <li>
                Task 1: Describe a graph, chart, map, or diagram (150 words)
              </li>
              <li>Task 2: Essay on an argument or problem (250 words)</li>
            </ul>

            <h4>General Training</h4>
            <ul>
              <li>Task 1: Letter writing (formal, semi-formal, or informal)</li>
              <li>
                Task 2: Essay on a general topic (more personal style allowed)
              </li>
            </ul>

            <h3>4. 🗣️ Speaking (11–14 minutes)</h3>
            <ul>
              <li>Part 1: Introduction & general questions (4–5 minutes)</li>
              <li>
                Part 2: Cue card (speak for 2 minutes on a topic after 1-minute
                prep)
              </li>
              <li>Part 3: Follow-up questions/discussion based on Part 2</li>
            </ul>
          </p>
        </div>
      </div>
    </section>
  );
}
