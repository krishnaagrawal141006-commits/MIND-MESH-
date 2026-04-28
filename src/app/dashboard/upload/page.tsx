"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, Mic, Square, FileAudio, CheckCircle2, Loader2, X, FileText } from "lucide-react"

type UploadMode = "idle" | "uploading" | "processing" | "done"
type InputMode = "file" | "record" | "transcript"

export default function UploadPage() {
  const [inputMode, setInputMode] = useState<InputMode>("file")
  const [uploadMode, setUploadMode] = useState<UploadMode>("idle")
  const [isDragging, setIsDragging] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (file: File) => {
    setSelectedFile(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFileSelect(file)
  }

  const handleProcess = async () => {
    setUploadMode("uploading")
    await new Promise(r => setTimeout(r, 1500))
    setUploadMode("processing")
    await new Promise(r => setTimeout(r, 2500))
    setUploadMode("done")
  }

  const canProcess = selectedFile || (inputMode === "transcript" && transcript.length > 50)

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-heading font-bold mb-2">Process a Meeting</h1>
        <p className="text-white/60">Upload an audio file, record live, or paste a transcript to generate AI insights.</p>
      </div>

      {/* Mode Selector */}
      <div className="flex gap-2 glass-card p-1 rounded-xl w-fit">
        {([
          { mode: "file" as InputMode, label: "Upload File", icon: <Upload className="w-4 h-4" /> },
          { mode: "record" as InputMode, label: "Record Live", icon: <Mic className="w-4 h-4" /> },
          { mode: "transcript" as InputMode, label: "Paste Transcript", icon: <FileText className="w-4 h-4" /> },
        ]).map(({ mode, label, icon }) => (
          <button
            key={mode}
            onClick={() => setInputMode(mode)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              inputMode === mode
                ? "bg-white text-black"
                : "text-white/60 hover:text-white"
            }`}
          >
            {icon} {label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* File Upload */}
        {inputMode === "file" && (
          <motion.div key="file" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`glass-card border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all ${
                isDragging ? "border-brand-violet bg-brand-violet/10" : "border-white/10 hover:border-white/30"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*,video/*"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
              />
              {selectedFile ? (
                <div className="space-y-3">
                  <div className="w-16 h-16 rounded-2xl bg-brand-violet/20 flex items-center justify-center mx-auto">
                    <FileAudio className="w-8 h-8 text-brand-violet" />
                  </div>
                  <p className="font-medium">{selectedFile.name}</p>
                  <p className="text-sm text-white/50">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                  <button
                    onClick={(e) => { e.stopPropagation(); setSelectedFile(null) }}
                    className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 mx-auto"
                  >
                    <X className="w-3 h-3" /> Remove
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto">
                    <Upload className="w-8 h-8 text-white/40" />
                  </div>
                  <div>
                    <p className="font-medium mb-1">Drag & drop your audio file here</p>
                    <p className="text-sm text-white/50">or click to browse — MP3, MP4, WAV, M4A supported</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Record */}
        {inputMode === "record" && (
          <motion.div key="record" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <div className="glass-card rounded-2xl p-12 text-center space-y-6">
              <div className={`relative w-24 h-24 rounded-full mx-auto flex items-center justify-center transition-all ${
                isRecording ? "bg-red-500/20 border-2 border-red-500" : "bg-white/5 border-2 border-white/10"
              }`}>
                {isRecording && (
                  <div className="absolute inset-0 rounded-full bg-red-500/20 animate-ping" />
                )}
                {isRecording ? <Square className="w-10 h-10 text-red-400" /> : <Mic className="w-10 h-10 text-white/60" />}
              </div>
              <div>
                <p className="font-medium mb-1">{isRecording ? "Recording..." : "Ready to Record"}</p>
                <p className="text-sm text-white/50">{isRecording ? "00:00:00" : "Click to start recording your meeting"}</p>
              </div>
              <button
                onClick={() => setIsRecording(!isRecording)}
                className={`px-8 py-3 rounded-full font-medium transition-all hover:scale-105 ${
                  isRecording ? "bg-red-500 text-white" : "bg-white text-black"
                }`}
              >
                {isRecording ? "Stop Recording" : "Start Recording"}
              </button>
            </div>
          </motion.div>
        )}

        {/* Transcript */}
        {inputMode === "transcript" && (
          <motion.div key="transcript" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <div className="space-y-3">
              <label className="text-sm font-medium text-white/80">Paste your meeting transcript</label>
              <textarea
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                rows={12}
                placeholder="Paste your meeting transcript here... (minimum 50 characters)"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm resize-none focus:outline-none focus:border-brand-violet/50 focus:ring-1 focus:ring-brand-violet/50 transition-all placeholder-white/20"
              />
              <p className="text-xs text-white/40">{transcript.length} characters</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Process Button */}
      {uploadMode === "idle" && (
        <button
          onClick={handleProcess}
          disabled={!canProcess}
          className="w-full py-4 rounded-xl font-medium transition-all bg-white text-black hover:bg-white/90 disabled:opacity-30 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-[0.99] shadow-2xl shadow-white/10"
        >
          Generate AI Insights →
        </button>
      )}

      {/* Processing States */}
      {uploadMode !== "idle" && (
        <div className="glass-card rounded-2xl p-8 space-y-6">
          {[
            { label: "Uploading file", done: uploadMode === "processing" || uploadMode === "done" },
            { label: "Transcribing audio", done: uploadMode === "done" },
            { label: "Generating AI summary & mind map", done: false },
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                {step.done ? (
                  <CheckCircle2 className="w-6 h-6 text-brand-cyan" />
                ) : uploadMode !== "done" && i === [uploadMode === "uploading" ? 0 : 1][0] ? (
                  <Loader2 className="w-6 h-6 text-brand-violet animate-spin" />
                ) : (
                  <div className="w-6 h-6 rounded-full border-2 border-white/20" />
                )}
              </div>
              <span className={step.done ? "text-white" : "text-white/40"}>{step.label}</span>
            </div>
          ))}
          {uploadMode === "done" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="pt-4 border-t border-white/10">
              <p className="text-brand-cyan font-medium mb-3">✓ Meeting processed successfully!</p>
              <a href="/meeting/1" className="inline-flex items-center gap-2 bg-white text-black px-6 py-2.5 rounded-lg font-medium hover:bg-white/90 transition-colors">
                View Insights →
              </a>
            </motion.div>
          )}
        </div>
      )}
    </div>
  )
}
