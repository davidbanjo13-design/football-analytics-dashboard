"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Upload, FileUp, Download, CheckCircle, XCircle, AlertCircle, FileText } from "lucide-react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { parseCsv, generateCsvTemplate, type ParseResult } from "@/lib/csvParser";
import { insertMatches, insertPlayers, insertPlayerStats, uploadFile } from "@/lib/database";

function UploadContent() {
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [parseResult, setParseResult] = useState<ParseResult | null>(null);
  const [uploadStatus, setUploadStatus] = useState<{
    type: 'success' | 'error' | 'info';
    message: string;
  } | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  }, []);

  const handleFile = async (selectedFile: File) => {
    if (!selectedFile.name.endsWith('.csv')) {
      setUploadStatus({
        type: 'error',
        message: 'Please upload a CSV file',
      });
      return;
    }

    setFile(selectedFile);
    setParsing(true);
    setParseResult(null);
    setUploadStatus(null);

    try {
      const result = await parseCsv(selectedFile);
      setParseResult(result);
      
      if (result.success) {
        setUploadStatus({
          type: 'success',
          message: `Successfully parsed ${result.data?.length} ${result.type} records`,
        });
      } else {
        setUploadStatus({
          type: 'error',
          message: result.error || 'Failed to parse CSV',
        });
      }
    } catch (error: any) {
      setUploadStatus({
        type: 'error',
        message: error.message || 'An error occurred while parsing the file',
      });
    } finally {
      setParsing(false);
    }
  };

  const handleUpload = async () => {
    if (!parseResult?.success || !parseResult.data || !file) {
      return;
    }

    setUploading(true);
    setUploadStatus(null);

    try {
      // Upload file to storage
      await uploadFile(file);

      // Insert data into database based on type
      let insertedCount = 0;
      
      switch (parseResult.type) {
        case 'matches':
          const matchData = await insertMatches(parseResult.data as any);
          insertedCount = matchData?.length || 0;
          break;
        case 'players':
          const playerData = await insertPlayers(parseResult.data as any);
          insertedCount = playerData?.length || 0;
          break;
        case 'player_stats':
          const statsData = await insertPlayerStats(parseResult.data as any);
          insertedCount = statsData?.length || 0;
          break;
      }

      setUploadStatus({
        type: 'success',
        message: `Successfully uploaded ${insertedCount} ${parseResult.type} to database!`,
      });
      
      // Reset after success
      setTimeout(() => {
        setFile(null);
        setParseResult(null);
      }, 3000);
      
    } catch (error: any) {
      setUploadStatus({
        type: 'error',
        message: error.message || 'Failed to upload data to database',
      });
    } finally {
      setUploading(false);
    }
  };

  const downloadTemplate = (type: 'matches' | 'players' | 'player_stats') => {
    const csvContent = generateCsvTemplate(type);
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${type}_template.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">Upload Data</h1>
          <p className="text-slate-400">Import your match, player, and performance data</p>
        </motion.div>

        {/* Templates Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6"
        >
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Download className="w-5 h-5 text-accent-400" />
            Download CSV Templates
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { type: 'matches' as const, label: 'Matches', icon: '⚽', desc: 'Match results & details' },
              { type: 'players' as const, label: 'Players', icon: '👥', desc: 'Player information' },
              { type: 'player_stats' as const, label: 'Player Stats', icon: '📊', desc: 'Performance metrics' },
            ].map((template) => (
              <button
                key={template.type}
                onClick={() => downloadTemplate(template.type)}
                className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent-500/50 rounded-xl p-4 transition-all text-left"
              >
                <div className="text-3xl mb-2">{template.icon}</div>
                <h3 className="text-white font-semibold mb-1 group-hover:text-accent-400 transition-colors">
                  {template.label}
                </h3>
                <p className="text-sm text-slate-400">{template.desc}</p>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Upload Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8"
        >
          {/* Drag & Drop Area */}
          <div
            className={`relative border-2 border-dashed rounded-xl p-12 transition-all ${
              dragActive
                ? 'border-accent-500 bg-accent-500/10'
                : 'border-white/20 hover:border-white/30'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              id="file-upload"
              accept=".csv"
              onChange={handleChange}
              className="hidden"
            />
            
            <label
              htmlFor="file-upload"
              className="cursor-pointer flex flex-col items-center"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-accent-500/20 to-accent-600/20 rounded-full flex items-center justify-center mb-4">
                <FileUp className="w-10 h-10 text-accent-400" />
              </div>
              
              <h3 className="text-xl font-semibold text-white mb-2">
                {file ? file.name : 'Drop your CSV file here'}
              </h3>
              
              <p className="text-slate-400 mb-4">
                or click to browse
              </p>
              
              <div className="bg-accent-500 hover:bg-accent-600 text-white px-6 py-2 rounded-lg transition-colors font-medium">
                Select File
              </div>
            </label>
          </div>

          {/* Parsing Status */}
          {parsing && (
            <div className="mt-6 flex items-center justify-center gap-3 text-white">
              <div className="w-5 h-5 border-2 border-accent-500 border-t-transparent rounded-full animate-spin"></div>
              <span>Parsing CSV file...</span>
            </div>
          )}

          {/* Upload Status */}
          {uploadStatus && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-6 flex items-start gap-3 p-4 rounded-lg ${
                uploadStatus.type === 'success'
                  ? 'bg-green-500/10 border border-green-500/20'
                  : uploadStatus.type === 'error'
                  ? 'bg-red-500/10 border border-red-500/20'
                  : 'bg-blue-500/10 border border-blue-500/20'
              }`}
            >
              {uploadStatus.type === 'success' && (
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
              )}
              {uploadStatus.type === 'error' && (
                <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              )}
              {uploadStatus.type === 'info' && (
                <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              )}
              <span className={`text-sm ${
                uploadStatus.type === 'success'
                  ? 'text-green-300'
                  : uploadStatus.type === 'error'
                  ? 'text-red-300'
                  : 'text-blue-300'
              }`}>
                {uploadStatus.message}
              </span>
            </motion.div>
          )}

          {/* Preview & Upload Button */}
          {parseResult?.success && parseResult.data && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6"
            >
              <div className="bg-white/5 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-white font-semibold flex items-center gap-2">
                    <FileText className="w-5 h-5 text-accent-400" />
                    Data Preview ({parseResult.type})
                  </h3>
                  <span className="text-sm text-slate-400">
                    {parseResult.data.length} records
                  </span>
                </div>
                <div className="text-sm text-slate-300">
                  Ready to upload to database
                </div>
              </div>

              <button
                onClick={handleUpload}
                disabled={uploading}
                className="w-full bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 disabled:from-slate-600 disabled:to-slate-700 text-white px-6 py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 shadow-lg shadow-accent-500/25"
              >
                {uploading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="w-5 h-5" />
                    Upload to Database
                  </>
                )}
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default function UploadPage() {
  return (
    <ProtectedRoute>
      <UploadContent />
    </ProtectedRoute>
  );
}

