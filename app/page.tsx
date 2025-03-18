import CommentRemover from "@/components/comment-remover"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen p-4 md:p-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-6 text-gray-800 dark:text-gray-100">
          Code Comment Remover
        </h1>
        <p className="text-center mb-8 text-gray-600 dark:text-gray-300">
          Paste your code below to remove all comments (single-line and multi-line)
        </p>
        <CommentRemover />
        <Footer />
      </div>
    </main>
  )
}

