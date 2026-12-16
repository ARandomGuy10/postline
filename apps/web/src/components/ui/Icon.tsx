// The app's only icon import. Swap the icon set here and every screen follows.
import {
  ArrowLeft, ArrowRight, Check, ChevronDown, ChevronLeft, ChevronRight, CircleAlert, Columns3, Ellipsis, ExternalLink, Flag, Home,
  Image, Inbox, Keyboard, LayoutList, Link, Moon, Pencil, Plug, RotateCcw, Search, Settings, ShieldCheck, ShieldAlert, Sparkles,
  Sun, Text, TrendingUp, Undo2, Video, X, CalendarDays, Workflow, Play, LoaderCircle, Palette, Layers, Droplet, Contrast, Plus, CircleCheck,
  AtSign, Camera, Music2, Briefcase, MessageCircle, Lock, Clock, Minus,
  Activity, Radar, BookOpen, Gauge, Send, PenLine, Eye,
  GripVertical, Trash2, Copy, Zap, User, Lightbulb, Repeat, Split, Film, Quote, Users, ClipboardPaste, LayoutGrid, Braces, ArrowUp, ArrowDown, Globe, FileText, Database, Folder, SquareTerminal, WandSparkles, Bot, KeyRound, NotebookPen, ScanText, Archive, ArchiveRestore, Smartphone, History, Mic,
  Heart, Bookmark, Share2, ThumbsUp, ChartNoAxesColumn, MessageSquare, Repeat2, MessageSquareReply,
  Scissors, ScrollText, Clapperboard, Upload, ListChecks,
  Sparkle,
  Laptop, Pause, SkipForward,
  type LucideIcon,
} from "lucide-react";

const ICONS = {
  "arrow-left": ArrowLeft, "arrow-right": ArrowRight, check: Check, "chevron-down": ChevronDown, "chevron-left": ChevronLeft,
  "chevron-right": ChevronRight, alert: CircleAlert, board: Columns3, more: Ellipsis, external: ExternalLink, flag: Flag, home: Home,
  image: Image, inbox: Inbox, keyboard: Keyboard, list: LayoutList, link: Link, moon: Moon, edit: Pencil, plug: Plug,
  rescore: RotateCcw, search: Search, settings: Settings, safe: ShieldCheck, unsafe: ShieldAlert, studio: Sparkles, sun: Sun,
  text: Text, results: TrendingUp, back: Undo2, video: Video, x: X, calendar: CalendarDays, flow: Workflow, play: Play,
  spinner: LoaderCircle, palette: Palette, layers: Layers, droplet: Droplet, contrast: Contrast, plus: Plus, done: CircleCheck,
  at: AtSign, camera: Camera, music: Music2, briefcase: Briefcase, message: MessageCircle, lock: Lock, clock: Clock, minus: Minus,
  activity: Activity, radar: Radar, book: BookOpen, gauge: Gauge, send: Send, write: PenLine, eye: Eye,
  grip: GripVertical, trash: Trash2, copy: Copy, zap: Zap, user: User, bulb: Lightbulb, mic: Mic, repeat: Repeat, split: Split, film: Film,
  quote: Quote, users: Users, paste: ClipboardPaste, grid: LayoutGrid, braces: Braces, up: ArrowUp, down: ArrowDown, globe: Globe,
  page: FileText, data: Database, folder: Folder, terminal: SquareTerminal, wand: WandSparkles, bot: Bot, key: KeyRound,
  note: NotebookPen, scan: ScanText, archive: Archive, unarchive: ArchiveRestore, phone: Smartphone, history: History,
  heart: Heart, bookmark: Bookmark, share: Share2, like: ThumbsUp, views: ChartNoAxesColumn, comment: MessageSquare, repost: Repeat2,
  changes: MessageSquareReply,
  // Recipe outputs: scripts, clip picks, reels
  scissors: Scissors, script: ScrollText, clapper: Clapperboard,
  upload: Upload, review: ListChecks,
  // The Claude chat
  sparkle: Sparkle,
  // Phone: desktop-only notes, pause a recipe, skip a post in Review
  laptop: Laptop, pause: Pause, skip: SkipForward,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 18, className }: { name: IconName; size?: number; className?: string }) {
  const C = ICONS[name];
  return <C size={size} strokeWidth={1.75} aria-hidden="true" className={className} />;
}
