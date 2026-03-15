"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Database, Folder, FileText, Video, File, ArrowLeft,
  ChevronRight, Download, Eye, Lock, Globe as GlobeIcon, X
} from "lucide-react";
import { s3Buckets } from "@/data/portfolio";

function FileIcon({ type }: { type: string }) {
  if (type === "folder") return <Folder size={16} className="text-aws-orange" />;
  if (type === "pdf") return <FileText size={16} className="text-red-400" />;
  if (type === "video") return <Video size={16} className="text-blue-400" />;
  if (type === "md") return <FileText size={16} className="text-green-400" />;
  return <File size={16} className="text-aws-text-secondary" />;
}

export default function S3Page() {
  const [activeBucket, setActiveBucket] = useState<(typeof s3Buckets)[0] | null>(null);
  const [selectedFile, setSelectedFile] = useState<(typeof s3Buckets)[0]["files"][0] | null>(null);

  return (
    <div className="p-6 space-y-4 max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <div className="aws-breadcrumb">
        <a href="/">Home</a>
        <ChevronRight size={12} />
        <span className="text-aws-text">S3</span>
        {activeBucket && (
          <>
            <ChevronRight size={12} />
            <button
              onClick={() => { setActiveBucket(null); setSelectedFile(null); }}
              className="text-aws-blue hover:text-sky-400 transition-colors"
            >
              Buckets
            </button>
            <ChevronRight size={12} />
            <span className="text-aws-text">{activeBucket.name}</span>
          </>
        )}
      </div>

      {/* Page header */}
      <div className="section-header">
        <div className="flex items-center gap-3">
          {activeBucket && (
            <button
              onClick={() => { setActiveBucket(null); setSelectedFile(null); }}
              className="p-1.5 hover:bg-aws-sidebar-hover rounded transition-colors"
            >
              <ArrowLeft size={16} className="text-aws-text-secondary" />
            </button>
          )}
          <Database size={22} className="text-green-400" />
          <div>
            <h1 className="section-title">
              {activeBucket ? activeBucket.name : "S3 Buckets"}
            </h1>
            <p className="text-aws-text-muted text-xs">
              {activeBucket
                ? `${activeBucket.objectCount} objects · ${activeBucket.size}`
                : `${s3Buckets.length} buckets`}
            </p>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!activeBucket ? (
          /* Bucket list */
          <motion.div
            key="buckets"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="aws-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="aws-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th className="hidden sm:table-cell">Region</th>
                      <th className="hidden md:table-cell">Objects</th>
                      <th className="hidden md:table-cell">Size</th>
                      <th className="hidden lg:table-cell">Access</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {s3Buckets.map((bucket, i) => (
                      <motion.tr
                        key={bucket.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="border-b border-aws-border hover:bg-aws-sidebar-hover cursor-pointer"
                        onClick={() => setActiveBucket(bucket)}
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <span className="text-xl">{bucket.icon}</span>
                            <div>
                              <span className="aws-link font-medium">{bucket.name}</span>
                              <p className="text-aws-text-muted text-xs">{bucket.description}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 hidden sm:table-cell">
                          <span className="text-aws-text-secondary text-xs font-mono">{bucket.region}</span>
                        </td>
                        <td className="px-4 py-3 hidden md:table-cell">
                          <span className="text-aws-text text-sm">{bucket.objectCount}</span>
                        </td>
                        <td className="px-4 py-3 hidden md:table-cell">
                          <span className="text-aws-text text-sm">{bucket.size}</span>
                        </td>
                        <td className="px-4 py-3 hidden lg:table-cell">
                          <span className={`flex items-center gap-1.5 text-xs ${
                            bucket.accessControl === "Public" ? "text-green-400" : "text-aws-text-secondary"
                          }`}>
                            {bucket.accessControl === "Public"
                              ? <GlobeIcon size={12} />
                              : <Lock size={12} />}
                            {bucket.accessControl}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <button
                            onClick={(e) => { e.stopPropagation(); setActiveBucket(bucket); }}
                            className="aws-link text-xs"
                          >
                            Browse
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Visual cards below table */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mt-4">
              {s3Buckets.map((bucket, i) => (
                <motion.button
                  key={bucket.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  onClick={() => setActiveBucket(bucket)}
                  className="aws-card p-4 text-left hover:border-aws-border-light transition-all group"
                >
                  <span className="text-2xl block mb-2">{bucket.icon}</span>
                  <p className="text-sm font-medium text-aws-text group-hover:text-aws-orange transition-colors truncate">
                    {bucket.label}
                  </p>
                  <p className="text-xs text-aws-text-muted">{bucket.objectCount} files</p>
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : (
          /* Object list */
          <motion.div
            key="objects"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            <div className="aws-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="aws-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th className="hidden sm:table-cell">Type</th>
                      <th className="hidden md:table-cell">Size</th>
                      <th className="hidden md:table-cell">Last Modified</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeBucket.files.map((file, i) => (
                      <motion.tr
                        key={file.key}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.04 }}
                        className="border-b border-aws-border hover:bg-aws-sidebar-hover cursor-pointer"
                        onClick={() => setSelectedFile(file)}
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            <FileIcon type={file.type} />
                            <div>
                              <span className="aws-link text-sm">{file.key}</span>
                              <p className="text-aws-text-muted text-xs mt-0.5 hidden sm:block">{file.description}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 hidden sm:table-cell">
                          <span className="text-xs px-2 py-0.5 rounded bg-aws-border/50 text-aws-text-secondary">
                            {file.type}
                          </span>
                        </td>
                        <td className="px-4 py-3 hidden md:table-cell">
                          <span className="text-aws-text-secondary text-xs">{file.size}</span>
                        </td>
                        <td className="px-4 py-3 hidden md:table-cell">
                          <span className="text-aws-text-secondary text-xs">{file.lastModified}</span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <button className="aws-link text-xs flex items-center gap-1">
                              <Eye size={11} /> View
                            </button>
                            <button className="aws-link text-xs flex items-center gap-1">
                              <Download size={11} /> Download
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Object Detail */}
            <AnimatePresence>
              {selectedFile && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="aws-panel"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <FileIcon type={selectedFile.type} />
                      <h3 className="font-medium text-aws-text">{selectedFile.key}</h3>
                    </div>
                    <button onClick={() => setSelectedFile(null)}>
                      <X size={16} className="text-aws-text-secondary hover:text-aws-text" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    {[
                      ["Type", selectedFile.type],
                      ["Size", selectedFile.size],
                      ["Last Modified", selectedFile.lastModified],
                      ["Description", selectedFile.description],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <p className="text-aws-text-muted text-xs mb-1">{k}</p>
                        <p className="text-aws-text">{v}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
