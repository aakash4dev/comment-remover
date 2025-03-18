"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Loader2, Copy, Check } from "lucide-react"

type Language = {
  name: string
  value: string
  singleLineComment: string[]
  multiLineComment: { start: string; end: string }[]
}

const languages: Language[] = [
  {
    name: "JavaScript/TypeScript",
    value: "javascript",
    singleLineComment: ["//"],
    multiLineComment: [{ start: "/*", end: "*/" }],
  },
  {
    name: "HTML",
    value: "html",
    singleLineComment: [],
    multiLineComment: [{ start: "<!--", end: "-->" }],
  },
  {
    name: "CSS",
    value: "css",
    singleLineComment: [],
    multiLineComment: [{ start: "/*", end: "*/" }],
  },
  {
    name: "Python",
    value: "python",
    singleLineComment: ["#"],
    multiLineComment: [
      { start: '"""', end: '"""' },
      { start: "'''", end: "'''" },
    ],
  },
  {
    name: "Java",
    value: "java",
    singleLineComment: ["//"],
    multiLineComment: [{ start: "/*", end: "*/" }],
  },
  {
    name: "C/C++",
    value: "cpp",
    singleLineComment: ["//"],
    multiLineComment: [{ start: "/*", end: "*/" }],
  },
  {
    name: "PHP",
    value: "php",
    singleLineComment: ["//", "#"],
    multiLineComment: [{ start: "/*", end: "*/" }],
  },
  {
    name: "Ruby",
    value: "ruby",
    singleLineComment: ["#"],
    multiLineComment: [{ start: "=begin", end: "=end" }],
  },
  {
    name: "SQL",
    value: "sql",
    singleLineComment: ["--"],
    multiLineComment: [{ start: "/*", end: "*/" }],
  },
]

export default function CommentRemover() {
  const [inputCode, setInputCode] = useState("")
  const [outputCode, setOutputCode] = useState("")
  const [language, setLanguage] = useState<string>("javascript")
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  // Helper function to escape special regex characters
  function escapeRegExp(string: string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  }

  const removeComments = () => {
    if (!inputCode.trim()) {
      setError("Please enter some code to process")
      return
    }

    setError(null)
    setIsProcessing(true)

    try {
      // Find the selected language configuration
      const selectedLang = languages.find((lang) => lang.value === language)

      if (!selectedLang) {
        throw new Error("Language not supported")
      }

      let processedCode = inputCode

      // Process multi-line comments first
      for (const { start, end } of selectedLang.multiLineComment) {
        try {
          const multiLineRegex = new RegExp(`${escapeRegExp(start)}[\\s\\S]*?${escapeRegExp(end)}`, "g")
          processedCode = processedCode.replace(multiLineRegex, "")
        } catch (e) {
          console.error("Error processing multi-line comments:", e)
        }
      }

      // Then process single-line comments
      for (const commentStart of selectedLang.singleLineComment) {
        try {
          const singleLineRegex = new RegExp(`${escapeRegExp(commentStart)}.*?$`, "gm")
          processedCode = processedCode.replace(singleLineRegex, "")
        } catch (e) {
          console.error("Error processing single-line comments:", e)
        }
      }

      // Clean up any extra blank lines that might have been created
      processedCode = processedCode.replace(/\n\s*\n\s*\n/g, "\n\n")

      setOutputCode(processedCode)

      // Use simple alert instead of toast to avoid potential issues
      // toast({
      //   title: "Comments removed",
      //   description: "All comments have been successfully removed from your code."
      // })
    } catch (err) {
      console.error("Error in comment removal:", err)
      setError("An error occurred while processing the code")
    } finally {
      setIsProcessing(false)
    }
  }

  const copyToClipboard = () => {
    if (!outputCode) return

    try {
      navigator.clipboard
        .writeText(outputCode)
        .then(() => {
          setCopied(true)
          setTimeout(() => setCopied(false), 2000)
          // Use simple alert instead of toast
          // toast({
          //   title: "Copied to clipboard",
          //   description: "The processed code has been copied to your clipboard."
          // })
        })
        .catch((err) => {
          console.error("Failed to copy:", err)
          // toast({
          //   title: "Failed to copy",
          //   description: "Could not copy to clipboard. Please try again.",
          //   variant: "destructive"
          // })
        })
    } catch (err) {
      console.error("Error in copy function:", err)
    }
  }

  return (
    <div className="grid gap-6">
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="w-full md:w-1/2">
              <label
                htmlFor="language-select"
                className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300"
              >
                Select Language
              </label>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger id="language-select" className="w-full">
                  <SelectValue placeholder="Select a language" />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.value} value={lang.value}>
                      {lang.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-1/2 flex items-end">
              <Button onClick={removeComments} disabled={isProcessing || !inputCode.trim()} className="w-full">
                {isProcessing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Remove Comments"
                )}
              </Button>
            </div>
          </div>

          {error && <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">{error}</div>}

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="input-code" className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Input Code
              </label>
              <Textarea
                id="input-code"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                placeholder="Paste your code here..."
                className="font-mono h-[400px] resize-none"
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="output-code" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Output Code
                </label>
                {outputCode && (
                  <Button variant="outline" size="sm" onClick={copyToClipboard} className="h-8">
                    {copied ? (
                      <>
                        <Check className="mr-1 h-4 w-4" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="mr-1 h-4 w-4" />
                        Copy
                      </>
                    )}
                  </Button>
                )}
              </div>
              <Textarea
                id="output-code"
                value={outputCode}
                readOnly
                placeholder="Processed code will appear here..."
                className="font-mono h-[400px] resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

