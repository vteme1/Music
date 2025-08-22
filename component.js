// <stdin>
import React, { useState, useRef, useEffect } from "https://esm.sh/react@18.2.0";
import { Play, Pause, SkipBack, SkipForward, Volume2, Shuffle, Repeat, Heart, Plus, Search, Upload, Music, List, User, Settings, Edit, Trash2, X, Save, Menu, Home, Mic2, Album, TrendingUp, Clock, MoreHorizontal, Download, FileUp } from "https://esm.sh/lucide-react?deps=react@18.2.0,react-dom@18.2.0";
function FullMusicStreaming() {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [tracks, setTracks] = useState([
    {
      id: 1,
      title: "Bohemian Rhapsody",
      artist: "Queen",
      album: "A Night at the Opera",
      duration: 355,
      cover: "assets/queen-rhapsody.jpeg?prompt=Queen%20bohemian%20rhapsody%20album%20cover%20vintage%20dramatic",
      liked: true,
      file: "https://www.soundjay.com/misc/sounds/magic-chime-02.mp3"
    },
    {
      id: 2,
      title: "Imagine",
      artist: "John Lennon",
      album: "Imagine",
      duration: 183,
      cover: "assets/lennon-imagine.jpeg?prompt=John%20Lennon%20imagine%20album%20peaceful%20piano%20white",
      liked: false,
      file: "https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3"
    },
    {
      id: 3,
      title: "Hotel California",
      artist: "Eagles",
      album: "Hotel California",
      duration: 391,
      cover: "assets/eagles-california.jpeg?prompt=Eagles%20hotel%20california%20desert%20sunset%20highway",
      liked: true,
      file: "https://www.soundjay.com/misc/sounds/magic-chime-01.mp3"
    },
    {
      id: 4,
      title: "Stairway to Heaven",
      artist: "Led Zeppelin",
      album: "Led Zeppelin IV",
      duration: 482,
      cover: "assets/zeppelin-stairway.jpeg?prompt=Led%20Zeppelin%20stairway%20heaven%20mystical%20symbols",
      liked: false,
      file: "https://www.soundjay.com/misc/sounds/bell-ringing-04.mp3"
    }
  ]);
  const [artists, setArtists] = useState([
    {
      id: "queen",
      name: "Queen",
      avatar: "assets/queen-avatar.jpeg?prompt=Queen%20band%20freddie%20mercury%20professional%20portrait",
      banner: "assets/queen-banner.jpeg?prompt=Queen%20concert%20stage%20epic%20lights%20crowd%20wide%20banner",
      bio: '\u041B\u0435\u0433\u0435\u043D\u0434\u0430\u0440\u043D\u0430\u044F \u0431\u0440\u0438\u0442\u0430\u043D\u0441\u043A\u0430\u044F \u0440\u043E\u043A-\u0433\u0440\u0443\u043F\u043F\u0430, \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u0432 1970 \u0433\u043E\u0434\u0443. \u0418\u0437\u0432\u0435\u0441\u0442\u043D\u0430 \u0441\u0432\u043E\u0438\u043C\u0438 \u0442\u0435\u0430\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u043C\u0438 \u0432\u044B\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F\u043C\u0438 \u0438 \u0445\u0438\u0442\u0430\u043C\u0438 \u043A\u0430\u043A "Bohemian Rhapsody" \u0438 "We Will Rock You".',
      followers: 45e6,
      genre: "Rock"
    },
    {
      id: "john-lennon",
      name: "John Lennon",
      avatar: "assets/lennon-avatar.jpeg?prompt=John%20Lennon%20glasses%20peaceful%20portrait%20professional",
      banner: "keys/lennon-banner?prompt=John%20Lennon%20imagine%20peace%20piano%20artistic%20wide%20banner",
      bio: '\u0423\u0447\u0430\u0441\u0442\u043D\u0438\u043A The Beatles, \u0441\u043E\u043B\u044C\u043D\u044B\u0439 \u043C\u0443\u0437\u044B\u043A\u0430\u043D\u0442, \u043F\u043E\u044D\u0442 \u0438 \u0431\u043E\u0440\u0435\u0446 \u0437\u0430 \u043C\u0438\u0440. \u0410\u0432\u0442\u043E\u0440 \u043A\u0443\u043B\u044C\u0442\u043E\u0432\u044B\u0445 \u043F\u0435\u0441\u0435\u043D "Imagine" \u0438 "Give Peace a Chance".',
      followers: 32e6,
      genre: "Rock/Pop"
    },
    {
      id: "eagles",
      name: "Eagles",
      avatar: "assets/eagles-avatar.jpeg?prompt=Eagles%20band%20california%20desert%20portrait%20professional",
      banner: "assets/eagles-banner.jpeg?prompt=Eagles%20hotel%20california%20desert%20highway%20sunset%20wide",
      bio: '\u0410\u043C\u0435\u0440\u0438\u043A\u0430\u043D\u0441\u043A\u0430\u044F \u0440\u043E\u043A-\u0433\u0440\u0443\u043F\u043F\u0430, \u043E\u0434\u043D\u0430 \u0438\u0437 \u0441\u0430\u043C\u044B\u0445 \u0443\u0441\u043F\u0435\u0448\u043D\u044B\u0445 \u0432 \u0438\u0441\u0442\u043E\u0440\u0438\u0438. \u0418\u0437\u0432\u0435\u0441\u0442\u043D\u0430 \u0445\u0438\u0442\u0430\u043C\u0438 "Hotel California" \u0438 "Take It Easy".',
      followers: 28e6,
      genre: "Rock/Country Rock"
    }
  ]);
  const [playlists, setPlaylists] = useState([
    { id: 1, name: "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435", description: "\u041B\u044E\u0431\u0438\u043C\u044B\u0435 \u0442\u0440\u0435\u043A\u0438", tracks: [1, 3] },
    { id: 2, name: "\u0420\u043E\u043A \u043A\u043B\u0430\u0441\u0441\u0438\u043A\u0430", description: "\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0440\u043E\u043A \u0445\u0438\u0442\u044B", tracks: [1, 3, 4] },
    { id: 3, name: "\u0420\u0430\u0441\u0441\u043B\u0430\u0431\u043B\u044F\u044E\u0449\u0430\u044F", description: "\u041C\u0443\u0437\u044B\u043A\u0430 \u0434\u043B\u044F \u043E\u0442\u0434\u044B\u0445\u0430", tracks: [2] }
  ]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("home");
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [showPlaylistForm, setShowPlaylistForm] = useState(false);
  const [showTrackForm, setShowTrackForm] = useState(false);
  const [showArtistForm, setShowArtistForm] = useState(false);
  const [showImportExport, setShowImportExport] = useState(false);
  const [editingPlaylist, setEditingPlaylist] = useState(null);
  const [editingTrack, setEditingTrack] = useState(null);
  const [editingArtist, setEditingArtist] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    title: "",
    artist: "",
    album: "",
    coverUrl: "",
    mp3Url: ""
  });
  const [playlistForm, setPlaylistForm] = useState({ name: "", description: "" });
  const [trackForm, setTrackForm] = useState({
    title: "",
    artist: "",
    album: "",
    duration: 0,
    coverUrl: "",
    mp3Url: ""
  });
  const [artistForm, setArtistForm] = useState({
    name: "",
    bio: "",
    genre: "",
    avatarUrl: "",
    bannerUrl: ""
  });
  const audioRef = useRef(null);
  const fileInputRef = useRef(null);
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };
  useEffect(() => {
    if (currentTrack && audioRef.current) {
      audioRef.current.src = currentTrack.file;
      audioRef.current.volume = volume;
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch((e) => {
          console.log("Playback failed:", e);
          setIsPlaying(false);
        });
      }
    }
  }, [currentTrack]);
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((e) => console.log("Playback failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      const updateProgress = () => {
        if (audio.duration) {
          const current = audio.currentTime;
          const total = audio.duration;
          setCurrentTime(current);
          setDuration(total);
          setProgress(current / total * 100);
        }
      };
      const handleLoadedData = () => {
        if (audio.duration) {
          setDuration(audio.duration);
        }
      };
      const handleEnded = () => {
        setIsPlaying(false);
        setProgress(0);
        setCurrentTime(0);
      };
      audio.addEventListener("timeupdate", updateProgress);
      audio.addEventListener("loadeddata", handleLoadedData);
      audio.addEventListener("ended", handleEnded);
      return () => {
        audio.removeEventListener("timeupdate", updateProgress);
        audio.removeEventListener("loadeddata", handleLoadedData);
        audio.removeEventListener("ended", handleEnded);
      };
    }
  }, [currentTrack]);
  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };
  const handleTrackSelect = (track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
    setProgress(0);
  };
  const handleProgressClick = (e) => {
    const audio = audioRef.current;
    if (audio && audio.duration) {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickPercent = clickX / rect.width;
      const newTime = clickPercent * audio.duration;
      audio.currentTime = newTime;
      setProgress(clickPercent * 100);
    }
  };
  const handleVolumeChange = (e) => {
    const audio = audioRef.current;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickPercent = clickX / rect.width;
    const newVolume = Math.max(0, Math.min(1, clickPercent));
    setVolume(newVolume);
    if (audio) {
      audio.volume = newVolume;
    }
  };
  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    files.forEach((file) => {
      if (file.type.startsWith("audio/")) {
        const newTrack = {
          id: Date.now() + Math.random(),
          title: file.name.replace(/\.[^/.]+$/, ""),
          artist: "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u0438\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C",
          album: "\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043D\u044B\u0435 \u0442\u0440\u0435\u043A\u0438",
          duration: 0,
          cover: "keys/uploaded-track?prompt=modern%20music%20note%20gradient%20colorful",
          liked: false,
          file: URL.createObjectURL(file)
        };
        setTracks((prev) => [...prev, newTrack]);
      }
    });
  };
  const handleUrlUpload = () => {
    if (!uploadForm.title || !uploadForm.artist || !uploadForm.mp3Url) {
      alert("\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u044F!");
      return;
    }
    const newTrack = {
      id: Date.now() + Math.random(),
      title: uploadForm.title,
      artist: uploadForm.artist,
      album: uploadForm.album || "\u0411\u0435\u0437 \u0430\u043B\u044C\u0431\u043E\u043C\u0430",
      duration: 0,
      cover: uploadForm.coverUrl || "assets/custom-track.jpeg?prompt=modern%20album%20cover%20colorful",
      liked: false,
      file: uploadForm.mp3Url
    };
    setTracks((prev) => [...prev, newTrack]);
    setUploadForm({ title: "", artist: "", album: "", coverUrl: "", mp3Url: "" });
    setShowUploadForm(false);
  };
  const createPlaylist = () => {
    if (!playlistForm.name) return;
    setPlaylists((prev) => [...prev, {
      id: Date.now(),
      name: playlistForm.name,
      description: playlistForm.description,
      tracks: []
    }]);
    setPlaylistForm({ name: "", description: "" });
    setShowPlaylistForm(false);
  };
  const updatePlaylist = () => {
    if (!playlistForm.name || !editingPlaylist) return;
    setPlaylists((prev) => prev.map(
      (playlist) => playlist.id === editingPlaylist.id ? { ...playlist, name: playlistForm.name, description: playlistForm.description } : playlist
    ));
    setPlaylistForm({ name: "", description: "" });
    setEditingPlaylist(null);
    setShowPlaylistForm(false);
  };
  const deletePlaylist = (playlistId) => {
    setPlaylists((prev) => prev.filter((p) => p.id !== playlistId));
    if (selectedPlaylist?.id === playlistId) {
      setSelectedPlaylist(null);
      setActiveTab("home");
    }
  };
  const updateTrack = () => {
    if (!trackForm.title || !trackForm.artist || !editingTrack) return;
    setTracks((prev) => prev.map(
      (track) => track.id === editingTrack.id ? {
        ...track,
        title: trackForm.title,
        artist: trackForm.artist,
        album: trackForm.album,
        duration: trackForm.duration,
        cover: trackForm.coverUrl || track.cover,
        file: trackForm.mp3Url || track.file
      } : track
    ));
    setTrackForm({ title: "", artist: "", album: "", duration: 0, coverUrl: "", mp3Url: "" });
    setEditingTrack(null);
    setShowTrackForm(false);
  };
  const deleteTrack = (trackId) => {
    setTracks((prev) => prev.filter((t) => t.id !== trackId));
    if (currentTrack?.id === trackId) {
      setCurrentTrack(null);
      setIsPlaying(false);
    }
    setPlaylists((prev) => prev.map((playlist) => ({
      ...playlist,
      tracks: playlist.tracks.filter((id) => id !== trackId)
    })));
  };
  const updateArtist = () => {
    if (!artistForm.name || !editingArtist) return;
    const updatedArtist = {
      ...editingArtist,
      name: artistForm.name,
      bio: artistForm.bio,
      genre: artistForm.genre,
      avatar: artistForm.avatarUrl || editingArtist.avatar,
      banner: artistForm.bannerUrl || editingArtist.banner
    };
    setArtists((prev) => prev.map(
      (artist) => artist.id === editingArtist.id ? updatedArtist : artist
    ));
    if (selectedArtist && selectedArtist.id === editingArtist.id) {
      setSelectedArtist(updatedArtist);
    }
    setArtistForm({ name: "", bio: "", genre: "", avatarUrl: "", bannerUrl: "" });
    setEditingArtist(null);
    setShowArtistForm(false);
  };
  const addToPlaylist = (trackId, playlistId) => {
    setPlaylists((prev) => prev.map(
      (playlist) => playlist.id === playlistId ? { ...playlist, tracks: [.../* @__PURE__ */ new Set([...playlist.tracks, trackId])] } : playlist
    ));
  };
  const toggleLike = (trackId) => {
    setTracks((prev) => prev.map(
      (track) => track.id === trackId ? { ...track, liked: !track.liked } : track
    ));
  };
  const filteredTracks = tracks.filter(
    (track) => track.title.toLowerCase().includes(searchTerm.toLowerCase()) || track.artist.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const exportData = () => {
    const data = {
      tracks,
      artists,
      playlists,
      version: "1.0",
      exportDate: (/* @__PURE__ */ new Date()).toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `music-library-${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  const importData = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.tracks) setTracks(data.tracks);
        if (data.artists) setArtists(data.artists);
        if (data.playlists) setPlaylists(data.playlists);
        alert("\u0414\u0430\u043D\u043D\u044B\u0435 \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0438\u043C\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u044B!");
        setShowImportExport(false);
      } catch (error) {
        alert("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0438\u043C\u043F\u043E\u0440\u0442\u0435 \u0444\u0430\u0439\u043B\u0430. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0444\u043E\u0440\u043C\u0430\u0442 \u0444\u0430\u0439\u043B\u0430.");
      }
    };
    reader.readAsText(file);
  };
  const getUniqueArtists = () => {
    const trackArtists = tracks.map((track) => track.artist);
    const uniqueNames = [...new Set(trackArtists)];
    return uniqueNames.map((artistName) => {
      const existingArtist = artists.find((a) => a.name === artistName);
      return existingArtist || {
        id: artistName.toLowerCase().replace(/\s+/g, "-"),
        name: artistName,
        avatar: `keys/artist-${artistName.toLowerCase().replace(/\s+/g, "-")}?prompt=${encodeURIComponent(artistName + " musician portrait")}`,
        banner: `keys/banner-${artistName.toLowerCase().replace(/\s+/g, "-")}?prompt=${encodeURIComponent(artistName + " concert stage banner")}`,
        bio: `\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C ${artistName}`,
        followers: Math.floor(Math.random() * 1e7) + 1e6,
        genre: "\u041C\u0443\u0437\u044B\u043A\u0430",
        tracks: tracks.filter((track) => track.artist === artistName)
      };
    }).map((artist) => ({
      ...artist,
      tracks: tracks.filter((track) => track.artist === artist.name)
    }));
  };
  const currentPlaylist = selectedArtist ? tracks.filter((track) => track.artist === selectedArtist.name) : selectedPlaylist ? tracks.filter((track) => selectedPlaylist.tracks.includes(track.id)) : filteredTracks;
  const featuredTracks = tracks.slice(0, 6);
  const recentlyPlayed = tracks.slice(-4).reverse();
  return /* @__PURE__ */ React.createElement("div", { className: "fixed inset-0 w-screen h-screen bg-black text-white overflow-hidden z-50" }, isMobileMenuOpen && /* @__PURE__ */ React.createElement("div", { className: "fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden", onClick: () => setIsMobileMenuOpen(false) }), /* @__PURE__ */ React.createElement("div", { className: "flex h-screen" }, /* @__PURE__ */ React.createElement("div", { className: `fixed lg:relative z-50 w-64 h-full bg-gray-900 transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}` }, /* @__PURE__ */ React.createElement("div", { className: "p-6 border-b border-gray-800" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ React.createElement("div", { className: "w-8 h-8 bg-gradient-to-r from-red-500 to-pink-500 rounded-lg flex items-center justify-center" }, /* @__PURE__ */ React.createElement(Music, { className: "w-5 h-5" })), /* @__PURE__ */ React.createElement("h1", { className: "text-xl font-bold" }, "Music")), /* @__PURE__ */ React.createElement(
    "button",
    {
      className: "lg:hidden",
      onClick: () => setIsMobileMenuOpen(false)
    },
    /* @__PURE__ */ React.createElement(X, { className: "w-5 h-5" })
  ))), /* @__PURE__ */ React.createElement("nav", { className: "p-6 space-y-2" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        setActiveTab("home");
        setSelectedPlaylist(null);
        setSelectedArtist(null);
        setIsMobileMenuOpen(false);
      },
      className: `w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center gap-3 ${activeTab === "home" ? "bg-red-600" : "hover:bg-gray-800"}`
    },
    /* @__PURE__ */ React.createElement(Home, { className: "w-5 h-5" }),
    "\u0413\u043B\u0430\u0432\u043D\u0430\u044F"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        setActiveTab("tracks");
        setSelectedPlaylist(null);
        setSelectedArtist(null);
        setIsMobileMenuOpen(false);
      },
      className: `w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center gap-3 ${activeTab === "tracks" && !selectedPlaylist && !selectedArtist ? "bg-red-600" : "hover:bg-gray-800"}`
    },
    /* @__PURE__ */ React.createElement(Music, { className: "w-5 h-5" }),
    "\u041C\u043E\u044F \u043C\u0443\u0437\u044B\u043A\u0430"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        const likedPlaylist = {
          id: "liked",
          name: "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435",
          tracks: tracks.filter((t) => t.liked).map((t) => t.id)
        };
        setSelectedPlaylist(likedPlaylist);
        setSelectedArtist(null);
        setActiveTab("playlist");
        setIsMobileMenuOpen(false);
      },
      className: `w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center gap-3 ${selectedPlaylist?.id === "liked" ? "bg-red-600" : "hover:bg-gray-800"}`
    },
    /* @__PURE__ */ React.createElement(Heart, { className: "w-5 h-5" }),
    "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        setActiveTab("artists");
        setSelectedPlaylist(null);
        setSelectedArtist(null);
        setIsMobileMenuOpen(false);
      },
      className: `w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center gap-3 ${activeTab === "artists" ? "bg-red-600" : "hover:bg-gray-800"}`
    },
    /* @__PURE__ */ React.createElement(User, { className: "w-5 h-5" }),
    "\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u0438"
  )), /* @__PURE__ */ React.createElement("div", { className: "px-6 mb-6" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between mb-4" }, /* @__PURE__ */ React.createElement("h3", { className: "text-sm font-semibold text-gray-400 uppercase tracking-wide" }, "\u041F\u043B\u0435\u0439\u043B\u0438\u0441\u0442\u044B"), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setShowPlaylistForm(true),
      className: "text-gray-400 hover:text-white transition-colors"
    },
    /* @__PURE__ */ React.createElement(Plus, { className: "w-4 h-4" })
  )), /* @__PURE__ */ React.createElement("div", { className: "space-y-1" }, playlists.map((playlist) => /* @__PURE__ */ React.createElement("div", { key: playlist.id, className: "group flex items-center" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        setSelectedPlaylist(playlist);
        setSelectedArtist(null);
        setActiveTab("playlist");
        setIsMobileMenuOpen(false);
      },
      className: `flex-1 text-left px-4 py-2 rounded-lg transition-colors text-sm ${selectedPlaylist?.id === playlist.id ? "bg-red-600" : "hover:bg-gray-800"}`
    },
    playlist.name
  ), /* @__PURE__ */ React.createElement("div", { className: "opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 ml-2" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        setEditingPlaylist(playlist);
        setPlaylistForm({ name: playlist.name, description: playlist.description || "" });
        setShowPlaylistForm(true);
      },
      className: "text-gray-400 hover:text-white p-1"
    },
    /* @__PURE__ */ React.createElement(Edit, { className: "w-3 h-3" })
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        if (window.confirm("\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u043B\u0435\u0439\u043B\u0438\u0441\u0442?")) {
          deletePlaylist(playlist.id);
        }
      },
      className: "text-gray-400 hover:text-red-400 p-1"
    },
    /* @__PURE__ */ React.createElement(Trash2, { className: "w-3 h-3" })
  )))))), /* @__PURE__ */ React.createElement("div", { className: "px-6 space-y-2" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => fileInputRef.current?.click(),
      className: "w-full flex items-center gap-3 px-4 py-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
    },
    /* @__PURE__ */ React.createElement(Upload, { className: "w-4 h-4" }),
    "\u0424\u0430\u0439\u043B"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        setShowUploadForm(true);
        setIsMobileMenuOpen(false);
      },
      className: "w-full flex items-center gap-3 px-4 py-3 bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
    },
    /* @__PURE__ */ React.createElement(Plus, { className: "w-4 h-4" }),
    "\u041F\u043E \u0441\u0441\u044B\u043B\u043A\u0435"
  )), /* @__PURE__ */ React.createElement(
    "input",
    {
      ref: fileInputRef,
      type: "file",
      multiple: true,
      accept: "audio/*",
      onChange: handleFileUpload,
      className: "hidden"
    }
  ), /* @__PURE__ */ React.createElement("div", { className: "px-6 mt-auto pb-6" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setShowImportExport(true),
      className: "w-full bg-gray-800 hover:bg-gray-700 px-4 py-3 rounded-lg transition-colors flex items-center gap-3 text-sm"
    },
    /* @__PURE__ */ React.createElement(Download, { className: "w-4 h-4" }),
    "\u0418\u043C\u043F\u043E\u0440\u0442/\u042D\u043A\u0441\u043F\u043E\u0440\u0442"
  ))), /* @__PURE__ */ React.createElement("div", { className: "flex-1 flex flex-col overflow-hidden" }, /* @__PURE__ */ React.createElement("div", { className: "p-4 lg:p-6 border-b border-gray-800 flex items-center justify-between" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      className: "lg:hidden",
      onClick: () => setIsMobileMenuOpen(true)
    },
    /* @__PURE__ */ React.createElement(Menu, { className: "w-6 h-6" })
  ), /* @__PURE__ */ React.createElement("div", { className: "relative flex-1 max-w-md mx-4" }, /* @__PURE__ */ React.createElement(Search, { className: "w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" }), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "text",
      placeholder: "\u041F\u043E\u0438\u0441\u043A...",
      value: searchTerm,
      onChange: (e) => setSearchTerm(e.target.value),
      className: "w-full pl-10 pr-4 py-2 bg-gray-900 rounded-full border-none focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"
    }
  )), /* @__PURE__ */ React.createElement("div", { className: "w-8 h-8 bg-gradient-to-r from-red-500 to-pink-500 rounded-full" })), /* @__PURE__ */ React.createElement("div", { className: "flex-1 overflow-y-auto" }, activeTab === "home" && /* @__PURE__ */ React.createElement("div", { className: "p-4 lg:p-6 space-y-8" }, /* @__PURE__ */ React.createElement("div", { className: "relative h-48 sm:h-64 lg:h-96 rounded-2xl overflow-hidden" }, /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-600 to-red-600" }, /* @__PURE__ */ React.createElement(
    "img",
    {
      src: "assets/music-hero.jpeg?prompt=modern%20music%20streaming%20hero%20colorful%20abstract%20waves",
      alt: "Hero",
      className: "w-full h-full object-cover opacity-50 mix-blend-overlay"
    }
  )), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" }), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 flex items-end p-6 lg:p-8" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h1", { className: "text-2xl sm:text-4xl lg:text-6xl font-bold mb-2" }, "\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0434\u043B\u044F \u0441\u0435\u0431\u044F"), /* @__PURE__ */ React.createElement("p", { className: "text-sm sm:text-xl lg:text-2xl text-gray-200 mb-4 lg:mb-6" }, "\u041D\u043E\u0432\u0443\u044E \u043C\u0443\u0437\u044B\u043A\u0443 \u043A\u0430\u0436\u0434\u044B\u0439 \u0434\u0435\u043D\u044C"), /* @__PURE__ */ React.createElement("div", { className: "flex flex-col sm:flex-row gap-3" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        setActiveTab("tracks");
        setSelectedPlaylist(null);
        setSelectedArtist(null);
      },
      className: "bg-white text-black px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors text-sm sm:text-lg"
    },
    "\u041F\u043E\u0441\u043B\u0443\u0448\u0430\u0442\u044C"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setActiveTab("artists"),
      className: "border border-gray-400 hover:border-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-semibold transition-colors text-sm sm:text-base"
    },
    "\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u0438"
  ))))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { className: "text-2xl lg:text-3xl font-bold mb-6 flex items-center gap-3" }, /* @__PURE__ */ React.createElement(Clock, { className: "w-7 h-7" }), "\u041D\u0435\u0434\u0430\u0432\u043D\u043E \u043F\u0440\u043E\u0441\u043B\u0443\u0448\u0430\u043D\u043D\u044B\u0435"), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" }, recentlyPlayed.map((track) => /* @__PURE__ */ React.createElement(
    "div",
    {
      key: track.id,
      onClick: () => handleTrackSelect(track),
      className: "group bg-gray-900/50 p-4 rounded-xl hover:bg-gray-800 cursor-pointer transition-all duration-300 hover:scale-105"
    },
    /* @__PURE__ */ React.createElement("div", { className: "relative aspect-square rounded-lg overflow-hidden mb-4" }, /* @__PURE__ */ React.createElement("img", { src: track.cover, alt: track.album, className: "w-full h-full object-cover" }), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center" }, /* @__PURE__ */ React.createElement("div", { className: "w-12 h-12 bg-red-500 rounded-full flex items-center justify-center" }, /* @__PURE__ */ React.createElement(Play, { className: "w-6 h-6 ml-1" })))),
    /* @__PURE__ */ React.createElement("h3", { className: "font-semibold truncate" }, track.title),
    /* @__PURE__ */ React.createElement("p", { className: "text-sm text-gray-400 truncate" }, track.artist)
  )))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { className: "text-2xl lg:text-3xl font-bold mb-6 flex items-center gap-3" }, /* @__PURE__ */ React.createElement(TrendingUp, { className: "w-7 h-7" }), "\u0420\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0438 \u0434\u043B\u044F \u0432\u0430\u0441"), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4" }, featuredTracks.map((track) => /* @__PURE__ */ React.createElement(
    "div",
    {
      key: track.id,
      onClick: () => handleTrackSelect(track),
      className: "group bg-gray-900/50 p-4 rounded-xl hover:bg-gray-800 cursor-pointer transition-all duration-300 hover:scale-105"
    },
    /* @__PURE__ */ React.createElement("div", { className: "relative aspect-square rounded-lg overflow-hidden mb-3" }, /* @__PURE__ */ React.createElement("img", { src: track.cover, alt: track.album, className: "w-full h-full object-cover" }), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center" }, /* @__PURE__ */ React.createElement("div", { className: "w-10 h-10 bg-red-500 rounded-full flex items-center justify-center" }, /* @__PURE__ */ React.createElement(Play, { className: "w-5 h-5 ml-1" })))),
    /* @__PURE__ */ React.createElement("h3", { className: "font-medium truncate text-sm" }, track.title),
    /* @__PURE__ */ React.createElement("p", { className: "text-xs text-gray-400 truncate" }, track.artist)
  ))))), activeTab === "artists" && !selectedArtist && /* @__PURE__ */ React.createElement("div", { className: "p-4 lg:p-6" }, /* @__PURE__ */ React.createElement("h1", { className: "text-3xl lg:text-4xl font-bold mb-8" }, "\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u0438"), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-6" }, getUniqueArtists().map((artist) => /* @__PURE__ */ React.createElement(
    "div",
    {
      key: artist.id,
      onClick: () => {
        setSelectedArtist(artist);
        setActiveTab("artist");
      },
      className: "cursor-pointer group"
    },
    /* @__PURE__ */ React.createElement("div", { className: "relative mb-4" }, /* @__PURE__ */ React.createElement("div", { className: "aspect-square rounded-full overflow-hidden bg-gradient-to-br from-red-600 to-pink-600" }, /* @__PURE__ */ React.createElement(
      "img",
      {
        src: artist.avatar,
        alt: artist.name,
        className: "w-full h-full object-cover"
      }
    )), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: (e) => {
          e.stopPropagation();
          handleTrackSelect(artist.tracks[0]);
        },
        className: "absolute bottom-2 right-2 w-12 h-12 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg hover:bg-red-600 hover:scale-110"
      },
      /* @__PURE__ */ React.createElement(Play, { className: "w-5 h-5 ml-1" })
    )),
    /* @__PURE__ */ React.createElement("h3", { className: "font-semibold text-center truncate text-lg" }, artist.name),
    /* @__PURE__ */ React.createElement("p", { className: "text-sm text-gray-400 text-center" }, artist.followers?.toLocaleString(), " \u043F\u043E\u0434\u043F\u0438\u0441\u0447\u0438\u043A\u043E\u0432")
  )))), activeTab === "artist" && selectedArtist && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "relative h-64 lg:h-80" }, /* @__PURE__ */ React.createElement(
    "img",
    {
      src: selectedArtist.banner,
      alt: selectedArtist.name,
      className: "w-full h-full object-cover"
    }
  ), /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" }), /* @__PURE__ */ React.createElement("div", { className: "absolute bottom-0 left-0 right-0 p-6 lg:p-8" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-end gap-6" }, /* @__PURE__ */ React.createElement("div", { className: "w-24 h-24 lg:w-32 lg:h-32 rounded-full overflow-hidden border-4 border-white/20" }, /* @__PURE__ */ React.createElement(
    "img",
    {
      src: selectedArtist.avatar,
      alt: selectedArtist.name,
      className: "w-full h-full object-cover"
    }
  )), /* @__PURE__ */ React.createElement("div", { className: "flex-1" }, /* @__PURE__ */ React.createElement("h1", { className: "text-4xl lg:text-6xl font-bold mb-2" }, selectedArtist.name), /* @__PURE__ */ React.createElement("p", { className: "text-lg lg:text-xl text-gray-200 mb-2" }, selectedArtist.followers?.toLocaleString(), " \u043F\u043E\u0434\u043F\u0438\u0441\u0447\u0438\u043A\u043E\u0432 \u2022 ", selectedArtist.genre), /* @__PURE__ */ React.createElement("p", { className: "text-gray-300" }, selectedArtist.bio)), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        setEditingArtist(selectedArtist);
        setArtistForm({
          name: selectedArtist.name,
          bio: selectedArtist.bio,
          genre: selectedArtist.genre || "",
          avatarUrl: selectedArtist.avatar || "",
          bannerUrl: selectedArtist.banner || ""
        });
        setShowArtistForm(true);
      },
      className: "bg-gray-800/50 hover:bg-gray-700/50 p-3 rounded-full transition-colors"
    },
    /* @__PURE__ */ React.createElement(Edit, { className: "w-5 h-5" })
  )), /* @__PURE__ */ React.createElement("div", { className: "flex gap-4 mt-6" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => selectedArtist.tracks[0] && handleTrackSelect(selectedArtist.tracks[0]),
      className: "bg-red-600 hover:bg-red-700 px-8 py-3 rounded-full font-semibold transition-colors flex items-center gap-2"
    },
    /* @__PURE__ */ React.createElement(Play, { className: "w-5 h-5" }),
    "\u0412\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438"
  ), /* @__PURE__ */ React.createElement("button", { className: "border border-gray-400 hover:border-white px-8 py-3 rounded-full font-semibold transition-colors" }, "\u041F\u043E\u0434\u043F\u0438\u0441\u0430\u0442\u044C\u0441\u044F")))), /* @__PURE__ */ React.createElement("div", { className: "p-4 lg:p-6" }, /* @__PURE__ */ React.createElement("h2", { className: "text-2xl font-bold mb-6" }, "\u041F\u043E\u043F\u0443\u043B\u044F\u0440\u043D\u044B\u0435 \u0442\u0440\u0435\u043A\u0438"), /* @__PURE__ */ React.createElement("div", { className: "space-y-2" }, selectedArtist.tracks.map((track, index) => /* @__PURE__ */ React.createElement(
    "div",
    {
      key: track.id,
      className: `flex items-center p-3 lg:p-4 rounded-xl hover:bg-gray-900 cursor-pointer transition-colors group ${currentTrack?.id === track.id ? "bg-gray-800" : ""}`,
      onClick: () => handleTrackSelect(track)
    },
    /* @__PURE__ */ React.createElement("div", { className: "w-4 text-gray-400 mr-4" }, index + 1),
    /* @__PURE__ */ React.createElement("div", { className: "w-12 h-12 lg:w-16 lg:h-16 rounded-lg overflow-hidden mr-4 flex-shrink-0" }, /* @__PURE__ */ React.createElement("img", { src: track.cover, alt: track.album, className: "w-full h-full object-cover" })),
    /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("h3", { className: "font-semibold truncate text-base lg:text-lg" }, track.title), /* @__PURE__ */ React.createElement("p", { className: "text-sm lg:text-base text-gray-400 truncate" }, track.album)),
    /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: (e) => {
          e.stopPropagation();
          toggleLike(track.id);
        },
        className: `transition-colors ${track.liked ? "text-red-400" : "text-gray-400 hover:text-white"}`
      },
      /* @__PURE__ */ React.createElement(Heart, { className: `w-5 h-5 ${track.liked ? "fill-current" : ""}` })
    ), /* @__PURE__ */ React.createElement("p", { className: "text-sm text-gray-400 w-12 text-right" }, formatTime(track.duration)))
  ))))), (activeTab === "tracks" || activeTab === "playlist" || selectedPlaylist) && /* @__PURE__ */ React.createElement("div", { className: "p-4 lg:p-6" }, /* @__PURE__ */ React.createElement("div", { className: "mb-8" }, /* @__PURE__ */ React.createElement("h1", { className: "text-3xl lg:text-4xl font-bold mb-2" }, selectedPlaylist ? selectedPlaylist.name : "\u041C\u043E\u044F \u043C\u0443\u0437\u044B\u043A\u0430"), /* @__PURE__ */ React.createElement("p", { className: "text-gray-400 text-lg" }, currentPlaylist.length, " \u0442\u0440\u0435\u043A\u043E\u0432")), /* @__PURE__ */ React.createElement("div", { className: "space-y-2" }, currentPlaylist.map((track, index) => /* @__PURE__ */ React.createElement(
    "div",
    {
      key: track.id,
      className: `flex items-center p-3 lg:p-4 rounded-xl hover:bg-gray-900 cursor-pointer transition-colors group ${currentTrack?.id === track.id ? "bg-gray-800" : ""}`,
      onClick: () => handleTrackSelect(track)
    },
    /* @__PURE__ */ React.createElement("div", { className: "w-12 h-12 lg:w-16 lg:h-16 rounded-lg overflow-hidden mr-4 flex-shrink-0" }, /* @__PURE__ */ React.createElement("img", { src: track.cover, alt: track.album, className: "w-full h-full object-cover" })),
    /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("h3", { className: "font-semibold truncate text-base lg:text-lg" }, track.title), /* @__PURE__ */ React.createElement("p", { className: "text-sm lg:text-base text-gray-400 truncate" }, track.artist)),
    /* @__PURE__ */ React.createElement("div", { className: "hidden lg:block flex-1 min-w-0 px-4" }, /* @__PURE__ */ React.createElement("p", { className: "text-sm text-gray-400 truncate" }, track.album)),
    /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement(
      "select",
      {
        onChange: (e) => {
          if (e.target.value) {
            addToPlaylist(track.id, parseInt(e.target.value));
            e.target.value = "";
          }
        },
        onClick: (e) => e.stopPropagation(),
        className: "text-xs bg-transparent text-gray-400 hover:text-white cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
      },
      /* @__PURE__ */ React.createElement("option", { value: "" }, "+"),
      playlists.map((playlist) => /* @__PURE__ */ React.createElement("option", { key: playlist.id, value: playlist.id, className: "bg-gray-800" }, playlist.name))
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: (e) => {
          e.stopPropagation();
          setEditingTrack(track);
          setTrackForm({
            title: track.title,
            artist: track.artist,
            album: track.album,
            duration: track.duration,
            coverUrl: "",
            mp3Url: ""
          });
          setShowTrackForm(true);
        },
        className: "text-gray-400 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
      },
      /* @__PURE__ */ React.createElement(Edit, { className: "w-4 h-4" })
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: (e) => {
          e.stopPropagation();
          if (window.confirm("\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u044D\u0442\u043E\u0442 \u0442\u0440\u0435\u043A?")) {
            deleteTrack(track.id);
          }
        },
        className: "text-gray-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
      },
      /* @__PURE__ */ React.createElement(Trash2, { className: "w-4 h-4" })
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: (e) => {
          e.stopPropagation();
          toggleLike(track.id);
        },
        className: `transition-colors ${track.liked ? "text-red-400" : "text-gray-400 hover:text-white"}`
      },
      /* @__PURE__ */ React.createElement(Heart, { className: `w-5 h-5 ${track.liked ? "fill-current" : ""}` })
    ), /* @__PURE__ */ React.createElement("p", { className: "text-sm text-gray-400 w-12 text-right" }, formatTime(track.duration)))
  ))))))), showUploadForm && /* @__PURE__ */ React.createElement("div", { className: "fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" }, /* @__PURE__ */ React.createElement("div", { className: "bg-gray-900 p-6 rounded-2xl w-full max-w-md" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between mb-6" }, /* @__PURE__ */ React.createElement("h3", { className: "text-xl font-bold" }, "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0442\u0440\u0435\u043A"), /* @__PURE__ */ React.createElement("button", { onClick: () => setShowUploadForm(false) }, /* @__PURE__ */ React.createElement(X, { className: "w-6 h-6" }))), /* @__PURE__ */ React.createElement("div", { className: "space-y-4" }, /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "text",
      placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0442\u0440\u0435\u043A\u0430 *",
      value: uploadForm.title,
      onChange: (e) => setUploadForm({ ...uploadForm, title: e.target.value }),
      className: "w-full p-3 bg-gray-800 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
    }
  ), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "text",
      placeholder: "\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C *",
      value: uploadForm.artist,
      onChange: (e) => setUploadForm({ ...uploadForm, artist: e.target.value }),
      className: "w-full p-3 bg-gray-800 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
    }
  ), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "text",
      placeholder: "\u0410\u043B\u044C\u0431\u043E\u043C",
      value: uploadForm.album,
      onChange: (e) => setUploadForm({ ...uploadForm, album: e.target.value }),
      className: "w-full p-3 bg-gray-800 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
    }
  ), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "url",
      placeholder: "\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043E\u0431\u043B\u043E\u0436\u043A\u0443",
      value: uploadForm.coverUrl,
      onChange: (e) => setUploadForm({ ...uploadForm, coverUrl: e.target.value }),
      className: "w-full p-3 bg-gray-800 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
    }
  ), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "url",
      placeholder: "\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 MP3 *",
      value: uploadForm.mp3Url,
      onChange: (e) => setUploadForm({ ...uploadForm, mp3Url: e.target.value }),
      className: "w-full p-3 bg-gray-800 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
    }
  ), /* @__PURE__ */ React.createElement("div", { className: "flex gap-3" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: handleUrlUpload,
      className: "flex-1 bg-red-600 hover:bg-red-700 py-3 rounded-lg font-medium"
    },
    "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => setShowUploadForm(false),
      className: "flex-1 bg-gray-700 hover:bg-gray-600 py-3 rounded-lg font-medium"
    },
    "\u041E\u0442\u043C\u0435\u043D\u0430"
  ))))), (showPlaylistForm || editingPlaylist) && /* @__PURE__ */ React.createElement("div", { className: "fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" }, /* @__PURE__ */ React.createElement("div", { className: "bg-gray-900 p-6 rounded-2xl w-full max-w-md" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between mb-6" }, /* @__PURE__ */ React.createElement("h3", { className: "text-xl font-bold" }, editingPlaylist ? "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C" : "\u041D\u043E\u0432\u044B\u0439 \u043F\u043B\u0435\u0439\u043B\u0438\u0441\u0442"), /* @__PURE__ */ React.createElement("button", { onClick: () => {
    setShowPlaylistForm(false);
    setEditingPlaylist(null);
    setPlaylistForm({ name: "", description: "" });
  } }, /* @__PURE__ */ React.createElement(X, { className: "w-6 h-6" }))), /* @__PURE__ */ React.createElement("div", { className: "space-y-4" }, /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "text",
      placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
      value: playlistForm.name,
      onChange: (e) => setPlaylistForm({ ...playlistForm, name: e.target.value }),
      className: "w-full p-3 bg-gray-800 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
    }
  ), /* @__PURE__ */ React.createElement(
    "textarea",
    {
      placeholder: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435",
      value: playlistForm.description,
      onChange: (e) => setPlaylistForm({ ...playlistForm, description: e.target.value }),
      className: "w-full p-3 bg-gray-800 rounded-lg focus:ring-2 focus:ring-red-500 outline-none h-24 resize-none"
    }
  ), /* @__PURE__ */ React.createElement("div", { className: "flex gap-3" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: editingPlaylist ? updatePlaylist : createPlaylist,
      className: "flex-1 bg-red-600 hover:bg-red-700 py-3 rounded-lg font-medium"
    },
    editingPlaylist ? "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C" : "\u0421\u043E\u0437\u0434\u0430\u0442\u044C"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        setShowPlaylistForm(false);
        setEditingPlaylist(null);
        setPlaylistForm({ name: "", description: "" });
      },
      className: "flex-1 bg-gray-700 hover:bg-gray-600 py-3 rounded-lg font-medium"
    },
    "\u041E\u0442\u043C\u0435\u043D\u0430"
  ))))), showTrackForm && editingTrack && /* @__PURE__ */ React.createElement("div", { className: "fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" }, /* @__PURE__ */ React.createElement("div", { className: "bg-gray-900 p-6 rounded-2xl w-full max-w-md" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between mb-6" }, /* @__PURE__ */ React.createElement("h3", { className: "text-xl font-bold" }, "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0442\u0440\u0435\u043A"), /* @__PURE__ */ React.createElement("button", { onClick: () => {
    setShowTrackForm(false);
    setEditingTrack(null);
  } }, /* @__PURE__ */ React.createElement(X, { className: "w-6 h-6" }))), /* @__PURE__ */ React.createElement("div", { className: "space-y-4" }, /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "text",
      placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
      value: trackForm.title,
      onChange: (e) => setTrackForm({ ...trackForm, title: e.target.value }),
      className: "w-full p-3 bg-gray-800 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
    }
  ), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "text",
      placeholder: "\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C",
      value: trackForm.artist,
      onChange: (e) => setTrackForm({ ...trackForm, artist: e.target.value }),
      className: "w-full p-3 bg-gray-800 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
    }
  ), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "text",
      placeholder: "\u0410\u043B\u044C\u0431\u043E\u043C",
      value: trackForm.album,
      onChange: (e) => setTrackForm({ ...trackForm, album: e.target.value }),
      className: "w-full p-3 bg-gray-800 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
    }
  ), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "number",
      placeholder: "\u0414\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C (\u0441\u0435\u043A)",
      value: trackForm.duration,
      onChange: (e) => setTrackForm({ ...trackForm, duration: parseInt(e.target.value) || 0 }),
      className: "w-full p-3 bg-gray-800 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
    }
  ), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "url",
      placeholder: "\u041D\u043E\u0432\u0430\u044F \u043E\u0431\u043B\u043E\u0436\u043A\u0430 (\u043E\u043F\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E)",
      value: trackForm.coverUrl,
      onChange: (e) => setTrackForm({ ...trackForm, coverUrl: e.target.value }),
      className: "w-full p-3 bg-gray-800 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
    }
  ), /* @__PURE__ */ React.createElement("div", { className: "flex gap-3" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: updateTrack,
      className: "flex-1 bg-red-600 hover:bg-red-700 py-3 rounded-lg font-medium"
    },
    "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        setShowTrackForm(false);
        setEditingTrack(null);
      },
      className: "flex-1 bg-gray-700 hover:bg-gray-600 py-3 rounded-lg font-medium"
    },
    "\u041E\u0442\u043C\u0435\u043D\u0430"
  ))))), showArtistForm && editingArtist && /* @__PURE__ */ React.createElement("div", { className: "fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" }, /* @__PURE__ */ React.createElement("div", { className: "bg-gray-900 p-6 rounded-2xl w-full max-w-md" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between mb-6" }, /* @__PURE__ */ React.createElement("h3", { className: "text-xl font-bold" }, "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0438\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044F"), /* @__PURE__ */ React.createElement("button", { onClick: () => {
    setShowArtistForm(false);
    setEditingArtist(null);
  } }, /* @__PURE__ */ React.createElement(X, { className: "w-6 h-6" }))), /* @__PURE__ */ React.createElement("div", { className: "space-y-4" }, /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "text",
      placeholder: "\u0418\u043C\u044F",
      value: artistForm.name,
      onChange: (e) => setArtistForm({ ...artistForm, name: e.target.value }),
      className: "w-full p-3 bg-gray-800 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
    }
  ), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "text",
      placeholder: "\u0416\u0430\u043D\u0440",
      value: artistForm.genre,
      onChange: (e) => setArtistForm({ ...artistForm, genre: e.target.value }),
      className: "w-full p-3 bg-gray-800 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
    }
  ), /* @__PURE__ */ React.createElement(
    "textarea",
    {
      placeholder: "\u0411\u0438\u043E\u0433\u0440\u0430\u0444\u0438\u044F",
      value: artistForm.bio,
      onChange: (e) => setArtistForm({ ...artistForm, bio: e.target.value }),
      className: "w-full p-3 bg-gray-800 rounded-lg focus:ring-2 focus:ring-red-500 outline-none h-24 resize-none"
    }
  ), /* @__PURE__ */ React.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ React.createElement("label", { className: "text-sm text-gray-400" }, "\u0410\u0432\u0430\u0442\u0430\u0440\u043A\u0430 (\u0441\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435):"), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "url",
      placeholder: "https://example.com/avatar.jpg",
      value: artistForm.avatarUrl || "",
      onChange: (e) => setArtistForm({ ...artistForm, avatarUrl: e.target.value }),
      className: "w-full p-3 bg-gray-800 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
    }
  )), /* @__PURE__ */ React.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ React.createElement("label", { className: "text-sm text-gray-400" }, "\u0411\u0430\u043D\u043D\u0435\u0440 (\u0441\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435):"), /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "url",
      placeholder: "https://example.com/banner.jpg",
      value: artistForm.bannerUrl || "",
      onChange: (e) => setArtistForm({ ...artistForm, bannerUrl: e.target.value }),
      className: "w-full p-3 bg-gray-800 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
    }
  )), /* @__PURE__ */ React.createElement("div", { className: "flex gap-3" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: updateArtist,
      className: "flex-1 bg-red-600 hover:bg-red-700 py-3 rounded-lg font-medium"
    },
    "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        setShowArtistForm(false);
        setEditingArtist(null);
      },
      className: "flex-1 bg-gray-700 hover:bg-gray-600 py-3 rounded-lg font-medium"
    },
    "\u041E\u0442\u043C\u0435\u043D\u0430"
  ))))), currentTrack && /* @__PURE__ */ React.createElement("div", { className: "fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800 p-3 sm:p-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2 sm:gap-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("div", { className: "w-10 h-10 sm:w-14 sm:h-14 rounded-lg overflow-hidden flex-shrink-0" }, /* @__PURE__ */ React.createElement("img", { src: currentTrack.cover, alt: currentTrack.album, className: "w-full h-full object-cover" })), /* @__PURE__ */ React.createElement("div", { className: "ml-2 sm:ml-4 min-w-0 flex-1" }, /* @__PURE__ */ React.createElement("h3", { className: "font-semibold truncate text-sm sm:text-base" }, currentTrack.title), /* @__PURE__ */ React.createElement("p", { className: "text-xs sm:text-sm text-gray-400 truncate" }, currentTrack.artist)), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => toggleLike(currentTrack.id),
      className: `ml-2 sm:ml-3 ${currentTrack.liked ? "text-red-400" : "text-gray-400 hover:text-white"}`
    },
    /* @__PURE__ */ React.createElement(Heart, { className: `w-4 h-4 sm:w-5 sm:h-5 ${currentTrack.liked ? "fill-current" : ""}` })
  )), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2 sm:gap-4" }, /* @__PURE__ */ React.createElement("button", { className: "text-gray-400 hover:text-white hidden lg:block" }, /* @__PURE__ */ React.createElement(Shuffle, { className: "w-5 h-5" })), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        const currentIndex = tracks.findIndex((t) => t.id === currentTrack?.id);
        const prevTrack = tracks[currentIndex - 1];
        if (prevTrack) {
          handleTrackSelect(prevTrack);
        }
      },
      className: "text-gray-400 hover:text-white disabled:opacity-50",
      disabled: !currentTrack || tracks.findIndex((t) => t.id === currentTrack?.id) === 0
    },
    /* @__PURE__ */ React.createElement(SkipBack, { className: "w-5 h-5 sm:w-6 sm:h-6" })
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: handlePlayPause,
      className: "w-10 h-10 sm:w-12 sm:h-12 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center"
    },
    isPlaying ? /* @__PURE__ */ React.createElement(Pause, { className: "w-5 h-5 sm:w-6 sm:h-6" }) : /* @__PURE__ */ React.createElement(Play, { className: "w-5 h-5 sm:w-6 sm:h-6 ml-0.5 sm:ml-1" })
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: () => {
        const currentIndex = tracks.findIndex((t) => t.id === currentTrack?.id);
        const nextTrack = tracks[currentIndex + 1];
        if (nextTrack) {
          handleTrackSelect(nextTrack);
        }
      },
      className: "text-gray-400 hover:text-white disabled:opacity-50",
      disabled: !currentTrack || tracks.findIndex((t) => t.id === currentTrack?.id) === tracks.length - 1
    },
    /* @__PURE__ */ React.createElement(SkipForward, { className: "w-5 h-5 sm:w-6 sm:h-6" })
  ), /* @__PURE__ */ React.createElement("button", { className: "text-gray-400 hover:text-white hidden lg:block" }, /* @__PURE__ */ React.createElement(Repeat, { className: "w-5 h-5" }))), /* @__PURE__ */ React.createElement("div", { className: "hidden lg:flex items-center gap-3 flex-1 justify-end max-w-32" }, /* @__PURE__ */ React.createElement(Volume2, { className: "w-5 h-5 text-gray-400" }), /* @__PURE__ */ React.createElement(
    "div",
    {
      className: "flex-1 bg-gray-700 rounded-full h-1 cursor-pointer",
      onClick: handleVolumeChange
    },
    /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "bg-red-400 h-1 rounded-full pointer-events-none",
        style: { width: `${volume * 100}%` }
      }
    )
  ))), /* @__PURE__ */ React.createElement("div", { className: "mt-4" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between text-xs text-gray-400 mb-2" }, /* @__PURE__ */ React.createElement("span", null, formatTime(Math.floor(currentTime))), /* @__PURE__ */ React.createElement("span", null, formatTime(Math.floor(duration)))), /* @__PURE__ */ React.createElement(
    "div",
    {
      className: "w-full bg-gray-700 rounded-full h-1 cursor-pointer hover:h-2 transition-all",
      onClick: handleProgressClick
    },
    /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "bg-red-400 h-1 rounded-full hover:h-2 transition-all",
        style: { width: `${progress}%` }
      }
    )
  ))), showImportExport && /* @__PURE__ */ React.createElement("div", { className: "fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" }, /* @__PURE__ */ React.createElement("div", { className: "bg-gray-900 rounded-lg w-full max-w-md border border-gray-700" }, /* @__PURE__ */ React.createElement("div", { className: "p-6 border-b border-gray-700 flex items-center justify-between" }, /* @__PURE__ */ React.createElement("h2", { className: "text-xl font-bold" }, "\u0418\u043C\u043F\u043E\u0440\u0442/\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0434\u0430\u043D\u043D\u044B\u0445"), /* @__PURE__ */ React.createElement("button", { onClick: () => setShowImportExport(false), className: "text-gray-400 hover:text-white" }, /* @__PURE__ */ React.createElement(X, { className: "w-6 h-6" }))), /* @__PURE__ */ React.createElement("div", { className: "p-6 space-y-4" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h3", { className: "text-lg font-semibold mb-3" }, "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0438"), /* @__PURE__ */ React.createElement("p", { className: "text-gray-400 text-sm mb-4" }, "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0432\u0441\u044E \u043C\u0443\u0437\u044B\u043A\u0430\u043B\u044C\u043D\u0443\u044E \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443 \u0432 \u0444\u0430\u0439\u043B JSON"), /* @__PURE__ */ React.createElement(
    "button",
    {
      onClick: exportData,
      className: "w-full bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
    },
    /* @__PURE__ */ React.createElement(Download, { className: "w-5 h-5" }),
    "\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443"
  )), /* @__PURE__ */ React.createElement("div", { className: "border-t border-gray-700 pt-4" }, /* @__PURE__ */ React.createElement("h3", { className: "text-lg font-semibold mb-3" }, "\u0418\u043C\u043F\u043E\u0440\u0442 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0438"), /* @__PURE__ */ React.createElement("p", { className: "text-gray-400 text-sm mb-4" }, "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0430\u043B\u044C\u043D\u0443\u044E \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443 \u0438\u0437 \u0444\u0430\u0439\u043B\u0430 JSON"), /* @__PURE__ */ React.createElement("div", { className: "relative" }, /* @__PURE__ */ React.createElement(
    "input",
    {
      type: "file",
      accept: ".json",
      onChange: importData,
      className: "hidden",
      id: "import-file"
    }
  ), /* @__PURE__ */ React.createElement(
    "label",
    {
      htmlFor: "import-file",
      className: "w-full bg-green-600 hover:bg-green-700 px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
    },
    /* @__PURE__ */ React.createElement(FileUp, { className: "w-5 h-5" }),
    "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0444\u0430\u0439\u043B \u0434\u043B\u044F \u0438\u043C\u043F\u043E\u0440\u0442\u0430"
  ))), /* @__PURE__ */ React.createElement("div", { className: "bg-yellow-900 border border-yellow-700 rounded-lg p-4" }, /* @__PURE__ */ React.createElement("p", { className: "text-yellow-300 text-sm" }, /* @__PURE__ */ React.createElement("strong", null, "\u0412\u043D\u0438\u043C\u0430\u043D\u0438\u0435:"), " \u0418\u043C\u043F\u043E\u0440\u0442 \u0437\u0430\u043C\u0435\u043D\u0438\u0442 \u0432\u0441\u0435 \u0442\u0435\u043A\u0443\u0449\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435. \u041F\u0435\u0440\u0435\u0434 \u0438\u043C\u043F\u043E\u0440\u0442\u043E\u043C \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0443\u0435\u043C \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u0443\u044E \u043A\u043E\u043F\u0438\u044E."))))), /* @__PURE__ */ React.createElement("audio", { ref: audioRef }));
}
export {
  FullMusicStreaming as default
};
