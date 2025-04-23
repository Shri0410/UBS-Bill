import React from "react";
import CadPdf from "../../../assets/Syllabus/Japanese Language.pdf";
import "./Description.css";
import { useNavigate } from "react-router-dom";

export default function Japanese() {


const navigate = useNavigate();

  const handleClick = () => {
    navigate("/courseinquiry", {
      state: {
        courseName: "Japanese Language",
        pdfFile: CadPdf,
      },
    });
  };

  return (
    <section className="desc-section">
      <div className="desc-container">
        <h1 className="desc-title">Japanese Language</h1>
        <div className="desc-content">
          <p className="desc-text left">
          <p>🗣️ <strong>What is Japanese?</strong><br />
            Japanese (日本語 – Nihongo) is the official language of Japan. It is spoken by over 125 million people and is known for its rich culture, politeness, and unique writing system.
          </p>

          <h2>📘 Japanese Language Syllabus Overview</h2>

          <h3>🟩 JLPT N5 (Beginner Level)</h3>
          <p><strong>Goal:</strong> Understand basic Japanese used in everyday situations.</p>
          <h4>1. Grammar</h4>
          <ul>
            <li>Basic sentence structure: Subject-Object-Verb (SOV)</li>
            <li>Particles: は (wa), が (ga), を (wo), に (ni), へ (e), で (de), の (no), と (to), も (mo)</li>
            <li>Verb forms: ます-form, て-form, dictionary form</li>
            <li>Adjective forms: い & な adjectives</li>
            <li>Question formation: か, なに, どこ, いつ, だれ</li>
            <li>Negative forms: ～ません, ～くない</li>
          </ul>

          <h4>2. Vocabulary</h4>
          <ul>
            <li>Greetings and self-introduction</li>
            <li>Numbers, time, days, months</li>
            <li>Daily activities, basic verbs</li>
            <li>Family, food, body parts, common objects</li>
          </ul>

          <h4>3. Kanji (~100)</h4>
          <p>Basic kanji like 日, 月, 火, 水, 木, 金, 土, 人, 本, 山, 川</p>

          <h4>4. Reading & Listening</h4>
          <ul>
            <li>Short sentences and dialogues</li>
            <li>Simple questions and announcements</li>
          </ul>

          <h3>🟨 JLPT N4 (Upper Beginner)</h3>
          <p><strong>Goal:</strong> Understand basic daily conversations and texts.</p>
          <h4>1. Grammar</h4>
          <ul>
            <li>Verb tenses: past, present, future</li>
            <li>Potential & volitional forms</li>
            <li>Polite vs. casual speech</li>
            <li>〜たい (want to), 〜なければならない (must), 〜ことができる (can)</li>
            <li>〜から / 〜ので (because)</li>
            <li>〜と / 〜たら (if/when)</li>
          </ul>

          <h4>2. Vocabulary</h4>
          <ul>
            <li>Travel, hobbies, weather, work</li>
            <li>More descriptive adjectives and verbs</li>
            <li>Expressions and idioms</li>
          </ul>

          <h4>3. Kanji (~300)</h4>
          <p>Common kanji used in signs, menus, stations</p>

          <h4>4. Reading & Listening</h4>
          <ul>
            <li>Short stories, conversations</li>
            <li>Instructions, notices, schedules</li>
          </ul>

          <h3>🟧 JLPT N3 (Intermediate)</h3>
          <p><strong>Goal:</strong> Understand everyday conversation and written materials to a greater extent.</p>
          <h4>1. Grammar</h4>
          <ul>
            <li>Casual speech patterns</li>
            <li>〜そうだ (hearsay), 〜ようだ (seems like), 〜てしまう (completion/regret)</li>
            <li>Passive and causative forms</li>
            <li>Relative clauses</li>
            <li>Use of formal and informal language in context</li>
          </ul>

          <h4>2. Vocabulary</h4>
          <ul>
            <li>Abstract concepts, feelings, formal words</li>
            <li>Synonyms and nuanced meanings</li>
          </ul>

          <h4>3. Kanji (~650)</h4>
          <p>Kanji used in newspapers, instructions, job-related contexts</p>

          <h4>4. Reading & Listening</h4>
          <ul>
            <li>Reading short essays, news excerpts</li>
            <li>Listening to natural speed conversations</li>
          </ul>

          <h3>Optional Add-ons</h3>
          <ul>
            <li><strong>Conversation Practice:</strong> Roleplays, travel scenarios, asking for help, shopping</li>
            <li><strong>Writing Practice:</strong> Self-introductions, short diary entries, simple essays</li>
            <li><strong>Cultural Insights:</strong> Japanese etiquette, festivals, traditions, food culture</li>
          </ul>

          <h2>✍️ Writing System</h2>
          <p>Japanese uses three scripts together:</p>
          <ol>
            <li><strong>Hiragana (ひらがな)</strong> – for native Japanese words and grammar</li>
            <li><strong>Katakana (カタカナ)</strong> – for foreign words and emphasis</li>
            <li><strong>Kanji (漢字)</strong> – Chinese characters used for nouns, verbs, and adjectives</li>
          </ol>

          <p><strong>➡ Example:</strong><br />
            わたしは がくせいです。 (I am a student.)<br />
            Written as: 私は学生です。
          </p>

          <h2>📖 Basic Sentence Structure</h2>
          <p>Japanese follows a Subject – Object – Verb (SOV) word order.</p>
          <p><strong>Example:</strong> I eat sushi. → わたしは すしを たべます。(Watashi wa sushi o tabemasu.)</p>

          <h2>🌸 Key Features of Japanese</h2>
          <ul>
            <li>Politeness levels: Casual, Polite, and Honorific language</li>
            <li>Particles: Small words that mark the role of words in a sentence (は, を, に, で, etc.)</li>
            <li>No plurals or articles like "a", "an", "the"</li>
            <li>Context-based language: Often subjects are omitted if understood</li>
          </ul>

          <h2>🤝 Why Learn Japanese?</h2>
          <ul>
            <li>Access to anime, manga, J-pop, and culture</li>
            <li>Business and career opportunities in Japan</li>
            <li>Travel and communication in Japan</li>
            <li>Mental challenge and cultural appreciation</li>
          </ul>

          <h2>🎯 Learning Goals (Beginner Level)</h2>
          <ul>
            <li>Read and write Hiragana & Katakana</li>
            <li>Understand basic vocabulary and grammar</li>
            <li>Form simple conversations</li>
            <li>Recognize basic kanji</li>
            <li>Prepare for JLPT N5/N4</li>
          </ul>
          </p>
        </div>
        <button className="enquiry-btn" onClick={handleClick}>
          Download Syllabus PDF
        </button>
      </div>
    </section>
  );
}
