import React, { useState, useEffect } from 'react';
import { FileText, Save, Trash2, Plus } from 'lucide-react';

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  sessionType: 'work' | 'break' | 'longBreak';
}

interface NotesPanelProps {
  currentSessionType: 'work' | 'break' | 'longBreak';
  pomodoroCount: number;
}

const NotesPanel: React.FC<NotesPanelProps> = ({ currentSessionType, pomodoroCount }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [currentNote, setCurrentNote] = useState<Note | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');

  // Load notes from localStorage
  useEffect(() => {
    const savedNotes = localStorage.getItem('pomodoro-notes');
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // Save notes to localStorage
  useEffect(() => {
    localStorage.setItem('pomodoro-notes', JSON.stringify(notes));
  }, [notes]);

  const createNewNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: newNoteTitle || `یادداشت ${pomodoroCount}`,
      content: newNoteContent,
      createdAt: new Date().toLocaleString('fa-IR'),
      sessionType: currentSessionType
    };
    
    setNotes(prev => [newNote, ...prev]);
    setCurrentNote(newNote);
    setNewNoteTitle('');
    setNewNoteContent('');
    setIsEditing(false);
  };

  const updateNote = () => {
    if (!currentNote) return;
    
    const updatedNote = {
      ...currentNote,
      title: newNoteTitle || currentNote.title,
      content: newNoteContent || currentNote.content
    };
    
    setNotes(prev => prev.map(note => 
      note.id === currentNote.id ? updatedNote : note
    ));
    setCurrentNote(updatedNote);
    setIsEditing(false);
  };

  const deleteNote = (noteId: string) => {
    setNotes(prev => prev.filter(note => note.id !== noteId));
    if (currentNote?.id === noteId) {
      setCurrentNote(null);
    }
  };

  const startEditing = (note: Note) => {
    setCurrentNote(note);
    setNewNoteTitle(note.title);
    setNewNoteContent(note.content);
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setIsEditing(false);
    setNewNoteTitle('');
    setNewNoteContent('');
    setCurrentNote(null);
  };

  const getSessionTypeColor = (type: string) => {
    switch (type) {
      case 'work': return 'text-primary-400 bg-primary-400/10';
      case 'break': return 'text-success-400 bg-success-400/10';
      case 'longBreak': return 'text-warning-400 bg-warning-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  const getSessionTypeText = (type: string) => {
    switch (type) {
      case 'work': return 'کار';
      case 'break': return 'استراحت';
      case 'longBreak': return 'استراحت طولانی';
      default: return 'نامشخص';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <FileText className="w-6 h-6 text-primary-400" />
          <h2 className="text-2xl font-bold text-gray-100 font-persian">یادداشت‌ها</h2>
        </div>
        <button
          onClick={() => setIsEditing(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span className="font-persian">یادداشت جدید</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Notes List */}
        <div className="lg:col-span-1">
          <div className="card p-4">
            <h3 className="text-lg font-semibold text-gray-100 mb-4 font-persian">فهرست یادداشت‌ها</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {notes.length === 0 ? (
                <p className="text-gray-400 text-center py-8 font-persian">هیچ یادداشتی وجود ندارد</p>
              ) : (
                notes.map(note => (
                  <div
                    key={note.id}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      currentNote?.id === note.id 
                        ? 'bg-primary-600/20 border border-primary-400' 
                        : 'bg-gray-700 hover:bg-gray-600'
                    }`}
                    onClick={() => setCurrentNote(note)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="text-gray-100 font-medium font-persian truncate">
                          {note.title}
                        </h4>
                        <p className="text-sm text-gray-400 mt-1 font-persian">
                          {note.content.substring(0, 50)}...
                        </p>
                        <div className="flex items-center space-x-2 mt-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-persian ${getSessionTypeColor(note.sessionType)}`}>
                            {getSessionTypeText(note.sessionType)}
                          </span>
                          <span className="text-xs text-gray-500">
                            {note.createdAt}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteNote(note.id);
                        }}
                        className="p-1 hover:bg-red-600 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-red-400" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Note Editor */}
        <div className="lg:col-span-2">
          <div className="card p-6">
            {isEditing ? (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-100 font-persian">
                  {currentNote ? 'ویرایش یادداشت' : 'یادداشت جدید'}
                </h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2 font-persian">
                    عنوان یادداشت
                  </label>
                  <input
                    type="text"
                    value={newNoteTitle}
                    onChange={(e) => setNewNoteTitle(e.target.value)}
                    placeholder="عنوان یادداشت را وارد کنید..."
                    className="input w-full"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2 font-persian">
                    محتوای یادداشت
                  </label>
                  <textarea
                    value={newNoteContent}
                    onChange={(e) => setNewNoteContent(e.target.value)}
                    placeholder="محتوای یادداشت را وارد کنید..."
                    rows={8}
                    className="input w-full resize-none"
                  />
                </div>
                
                <div className="flex space-x-3">
                  <button
                    onClick={currentNote ? updateNote : createNewNote}
                    className="btn-success flex items-center space-x-2"
                  >
                    <Save className="w-4 h-4" />
                    <span className="font-persian">ذخیره</span>
                  </button>
                  <button
                    onClick={cancelEditing}
                    className="btn-secondary font-persian"
                  >
                    لغو
                  </button>
                </div>
              </div>
            ) : currentNote ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-100 font-persian">
                    {currentNote.title}
                  </h3>
                  <button
                    onClick={() => startEditing(currentNote)}
                    className="btn-secondary font-persian"
                  >
                    ویرایش
                  </button>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-persian ${getSessionTypeColor(currentNote.sessionType)}`}>
                    {getSessionTypeText(currentNote.sessionType)}
                  </span>
                  <span className="text-sm text-gray-400">
                    {currentNote.createdAt}
                  </span>
                </div>
                
                <div className="bg-gray-800 rounded-lg p-4">
                  <p className="text-gray-300 font-persian whitespace-pre-wrap">
                    {currentNote.content}
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-400 font-persian mb-2">
                  هیچ یادداشتی انتخاب نشده
                </h3>
                <p className="text-gray-500 font-persian">
                  یک یادداشت از فهرست انتخاب کنید یا یادداشت جدیدی ایجاد کنید
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotesPanel;
