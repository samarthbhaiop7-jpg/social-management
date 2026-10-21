'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Image as ImageIcon,
  Film,
  Upload,
  Search,
  Folder,
  Trash2,
  ExternalLink,
  Plus,
  Tag,
  CheckCircle2,
  Share2,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatNumber, formatDate } from '@/lib/utils';
import { MediaAsset } from '@/types';

export default function MediaLibraryPage() {
  const router = useRouter();
  const { mediaAssets, addMediaAsset, deleteMediaAsset, addToast } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFolder, setSelectedFolder] = useState<string>('All');
  const [previewAsset, setPreviewAsset] = useState<MediaAsset | null>(null);

  const folders = ['All', 'Infographics', 'Banners', 'Portraits', 'Composer Uploads', 'General'];

  const filteredAssets = mediaAssets.filter((asset) => {
    const matchesFolder = selectedFolder === 'All' || asset.folder_name === selectedFolder;
    const matchesSearch =
      asset.file_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFolder && matchesSearch;
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isVideo = file.type.startsWith('video');
    const fakeUrl = isVideo
      ? 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'
      : URL.createObjectURL(file);

    addMediaAsset({
      uploader_id: 'user-demo-01',
      file_name: file.name,
      file_path: `/uploads/${file.name}`,
      file_url: fakeUrl,
      thumbnail_url: fakeUrl,
      media_type: file.type || 'image/jpeg',
      file_size_bytes: file.size,
      folder_name: selectedFolder === 'All' ? 'General' : selectedFolder,
      tags: ['Uploaded'],
    });
  };

  const handleUseInComposer = (asset: MediaAsset) => {
    addToast('info', 'Loaded Creative', `Loaded ${asset.file_name} into Composer.`);
    router.push('/dashboard/composer');
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Media Asset Library</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Secure asset repository for high-resolution 4K creatives, reels, carousels, and channel banners.
          </p>
        </div>

        <label className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs cursor-pointer transition flex items-center gap-2 shadow-md shadow-violet-600/30">
          <Upload className="h-4 w-4" /> Upload New Asset
          <input
            type="file"
            accept="image/*,video/*"
            onChange={handleFileUpload}
            className="hidden"
          />
        </label>
      </div>

      {/* Filter and Folder Bar */}
      <div className="rounded-2xl bg-[#0F1629] border border-slate-800 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search file name or tag..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#090D16] border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {folders.map((f) => (
              <button
                key={f}
                onClick={() => setSelectedFolder(f)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 ${
                  selectedFolder === f
                    ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30'
                    : 'bg-[#090D16] text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                <Folder className="h-3 w-3" />
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Assets Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredAssets.map((asset) => (
          <div
            key={asset.id}
            className="rounded-2xl bg-[#0F1629] border border-slate-800 overflow-hidden group hover:border-violet-500/40 transition flex flex-col justify-between"
          >
            <div
              onClick={() => setPreviewAsset(asset)}
              className="aspect-square w-full bg-[#090D16] relative cursor-pointer overflow-hidden"
            >
              <img
                src={asset.thumbnail_url || asset.file_url}
                alt={asset.file_name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
              <span className="absolute top-2 left-2 text-[10px] font-mono font-semibold bg-black/70 text-slate-200 px-2 py-0.5 rounded backdrop-blur-sm">
                {asset.media_type.includes('video') ? 'VIDEO' : 'IMAGE'}
              </span>
              <span className="absolute bottom-2 right-2 text-[10px] bg-black/70 text-slate-300 px-2 py-0.5 rounded font-mono">
                {(asset.file_size_bytes / 1024 / 1024).toFixed(1)} MB
              </span>
            </div>

            <div className="p-4 space-y-2">
              <div className="text-xs font-bold text-white truncate" title={asset.file_name}>
                {asset.file_name}
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span>Folder: {asset.folder_name}</span>
                <span>Used: {asset.usage_count}x</span>
              </div>

              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <button
                  onClick={() => handleUseInComposer(asset)}
                  className="flex-1 py-1.5 rounded-lg bg-violet-600/20 hover:bg-violet-600 text-violet-300 hover:text-white font-semibold text-xs transition flex items-center justify-center gap-1"
                >
                  <Share2 className="h-3 w-3" /> Use in Composer
                </button>
                <button
                  onClick={() => deleteMediaAsset(asset.id)}
                  className="p-1.5 rounded-lg bg-[#090D16] hover:bg-rose-950 text-slate-400 hover:text-rose-400 border border-slate-800 transition"
                  title="Delete Asset"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredAssets.length === 0 && (
          <div className="col-span-full text-center py-16 border border-dashed border-slate-800 rounded-2xl">
            <ImageIcon className="h-10 w-10 text-slate-600 mx-auto mb-2" />
            <h3 className="text-sm font-bold text-white">No assets in this folder</h3>
            <p className="text-xs text-slate-400 mt-1">Upload images or videos to build your workspace library.</p>
          </div>
        )}
      </div>

      {/* Media Preview Modal */}
      {previewAsset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="max-w-2xl w-full bg-[#0F1629] border border-slate-700 rounded-2xl p-6 shadow-2xl relative space-y-4">
            <button
              onClick={() => setPreviewAsset(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white text-xs px-2 py-1 rounded"
            >
              ✕
            </button>

            <h3 className="text-base font-bold text-white truncate max-w-[80%]">
              {previewAsset.file_name}
            </h3>

            <div className="rounded-xl overflow-hidden max-h-[420px] bg-black flex items-center justify-center">
              <img
                src={previewAsset.file_url}
                alt="Preview"
                className="max-h-[420px] w-auto object-contain"
              />
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
              <span>Size: {(previewAsset.file_size_bytes / 1024 / 1024).toFixed(2)} MB</span>
              <button
                onClick={() => {
                  handleUseInComposer(previewAsset);
                  setPreviewAsset(null);
                }}
                className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs"
              >
                Use in Composer →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
