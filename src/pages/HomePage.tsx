import { Link } from "react-router-dom";
import { questionSets, getYears, getSetsByYear } from "../data/questionBank";
import { useProgress } from "../hooks/useProgress";
import { ProgressBar } from "../components/ProgressBar";

export function HomePage() {
  const years = getYears();
  const { getYearStats } = useProgress();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        CAP English Exam Practice
      </h1>
      <p className="text-gray-600 mb-8">
        Part 2 Reading Comprehension — 10 years of exams (105-114)
      </p>

      {/* Overall stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">
            {questionSets.length}
          </div>
          <div className="text-sm text-gray-500">Question Sets</div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">
            {questionSets.reduce((acc, s) => acc + s.questions.length, 0)}
          </div>
          <div className="text-sm text-gray-500">Total Questions</div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{years.length}</div>
          <div className="text-sm text-gray-500">Exam Years</div>
        </div>
      </div>

      {/* Year cards */}
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Select Exam Year</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {years.map((year) => {
          const sets = getSetsByYear(year);
          const stats = getYearStats(year, sets);
          const yearCE = sets[0]?.yearCE || year + 1911;

          return (
            <Link
              key={year}
              to={`/practice/${year}`}
              className="block bg-white rounded-xl border border-gray-200 p-5 hover:border-blue-300 hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <span className="text-lg font-bold text-gray-800">
                    {year}
                  </span>
                  <span className="text-sm text-gray-500 ml-2">({yearCE})</span>
                </div>
                <div className="text-sm text-gray-500">
                  {sets.length} sets, {stats.totalQuestions} questions
                </div>
              </div>
              <ProgressBar
                current={stats.answeredQuestions}
                total={stats.totalQuestions}
                correct={stats.correctAnswers}
                label="Progress"
              />
              <div className="mt-2 flex flex-wrap gap-1">
                {sets.map((s) => {
                  const setStats = getYearStats(year, [s]);
                  let color = "bg-gray-200"; // not started
                  if (setStats.answeredQuestions === setStats.totalQuestions) {
                    color =
                      setStats.correctAnswers === setStats.totalQuestions
                        ? "bg-green-400"
                        : "bg-blue-400";
                  } else if (setStats.answeredQuestions > 0) {
                    color = "bg-yellow-400";
                  }
                  return (
                    <div
                      key={s.id}
                      className={`w-3 h-3 rounded-full ${color}`}
                      title={`Q${s.questionRange[0]}-${s.questionRange[1]}`}
                    />
                  );
                })}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick links */}
      <div className="mt-8 flex gap-4">
        <Link
          to="/review"
          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors"
        >
          Review Bookmarks & Wrong Answers
        </Link>
      </div>
    </div>
  );
}
