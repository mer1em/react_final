import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Check, Clock, Calendar, Settings, ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addDays, startOfWeek, isSameDay } from 'date-fns';
import { toast } from 'sonner';

interface ScheduleItem {
  id: string;
  name: string;
  time: string;
  taken: boolean;
  note?: string;
}

const SchedulePage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isGeorgian = i18n.language === 'ka';

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [scheduleItems, setScheduleItems] = useState<ScheduleItem[]>([
    { id: '1', name: 'Selenaze', time: '13:00', taken: false, note: 'Take 1 pill' },
    { id: '2', name: 'Hidroferol', time: '14:03', taken: false, note: 'Take 1 pill' },
    { id: '3', name: 'Seraze', time: '17:00', taken: false, note: 'Take 1 pill' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newMedicine, setNewMedicine] = useState({ name: '', time: '', note: '' });

  const weekStart = startOfWeek(selectedDate, { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const handleToggleTaken = (id: string) => {
    setScheduleItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, taken: !item.taken } : item))
    );
    toast.success(t('product.addedToSaved'));
  };

  const handleAddMedicine = () => {
    if (newMedicine.name && newMedicine.time) {
      setScheduleItems((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          name: newMedicine.name,
          time: newMedicine.time,
          taken: false,
          note: newMedicine.note,
        },
      ]);
      setNewMedicine({ name: '', time: '', note: '' });
      setIsModalOpen(false);
      toast.success('Medicine added to schedule');
    }
  };

  const handlePrevWeek = () => {
    setSelectedDate((prev) => addDays(prev, -7));
  };

  const handleNextWeek = () => {
    setSelectedDate((prev) => addDays(prev, 7));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 bg-background z-40 px-4 pt-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-foreground">
            {format(selectedDate, isGeorgian ? 'd MMMM' : 'MMMM d')}
          </h1>
          <button className="p-2 rounded-full bg-secondary hover:bg-accent transition-colors">
            <Settings className="w-5 h-5 text-foreground" />
          </button>
        </div>

        <div className="flex items-center justify-between mb-2">
          <button
            onClick={handlePrevWeek}
            className="p-1 rounded-full hover:bg-secondary transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-muted-foreground" />
          </button>
          <span className="text-sm font-medium text-muted-foreground">
            {format(weekStart, 'MMM yyyy')}
          </span>
          <button
            onClick={handleNextWeek}
            className="p-1 rounded-full hover:bg-secondary transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <div className="flex justify-between gap-1">
          {weekDays.map((day) => {
            const isSelected = isSameDay(day, selectedDate);
            const isToday = isSameDay(day, new Date());

            return (
              <motion.button
                key={day.toISOString()}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedDate(day)}
                className={`flex flex-col items-center py-2 px-2.5 rounded-xl transition-colors flex-1 ${
                  isSelected
                    ? 'bg-primary text-primary-foreground'
                    : isToday
                    ? 'bg-accent text-accent-foreground'
                    : 'hover:bg-secondary'
                }`}
              >
                <span className="text-xs font-medium uppercase">
                  {format(day, 'EEE').slice(0, 3)}
                </span>
                <span className={`text-lg font-bold ${isSelected ? '' : 'text-foreground'}`}>
                  {format(day, 'd')}
                </span>
              </motion.button>
            );
          })}
        </div>
      </header>

      <main className="px-4 pb-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {['13:00', '17:00'].map((time) => {
            const itemsAtTime = scheduleItems.filter((item) => item.time.startsWith(time.slice(0, 2)));
            if (itemsAtTime.length === 0) return null;

            return (
              <motion.div key={time} variants={itemVariants}>
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground">{time}</span>
                </div>
                <div className="space-y-2">
                  {itemsAtTime.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      className={`flex items-center justify-between p-4 rounded-xl bg-card transition-all ${
                        item.taken ? 'opacity-60' : ''
                      }`}
                      style={{ boxShadow: 'var(--shadow-card)' }}
                    >
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleToggleTaken(item.id)}
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                            item.taken
                              ? 'bg-success border-success'
                              : 'border-border hover:border-primary'
                          }`}
                        >
                          {item.taken && <Check className="w-4 h-4 text-success-foreground" />}
                        </button>
                        <div>
                          <h3
                            className={`font-semibold ${
                              item.taken ? 'line-through text-muted-foreground' : 'text-primary'
                            }`}
                          >
                            {item.name}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {item.note} • Taken at {item.time}, Today
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {scheduleItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-16 text-center"
          >
            <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
              <Calendar className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-lg font-semibold text-foreground mb-2">No medicines scheduled</h2>
            <p className="text-sm text-muted-foreground max-w-xs">
              Add your first medicine reminder to get started
            </p>
          </motion.div>
        )}
      </main>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-24 right-4 w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center z-50"
        style={{ boxShadow: 'var(--shadow-primary)' }}
      >
        <Plus className="w-6 h-6" />
      </motion.button>

      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="modal-overlay"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 bg-card rounded-t-3xl z-50 p-6"
            >
              <div className="w-12 h-1 bg-border rounded-full mx-auto mb-6" />
              <h2 className="text-xl font-bold text-foreground mb-6">Add Medicine</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Medicine Name
                  </label>
                  <input
                    type="text"
                    value={newMedicine.name}
                    onChange={(e) => setNewMedicine({ ...newMedicine, name: e.target.value })}
                    placeholder="e.g., Vitamin C"
                    className="w-full px-4 py-3 rounded-xl bg-secondary border-0 focus:ring-2 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Time</label>
                  <input
                    type="time"
                    value={newMedicine.time}
                    onChange={(e) => setNewMedicine({ ...newMedicine, time: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-secondary border-0 focus:ring-2 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Note (optional)
                  </label>
                  <input
                    type="text"
                    value={newMedicine.note}
                    onChange={(e) => setNewMedicine({ ...newMedicine, note: e.target.value })}
                    placeholder="e.g., Take with food"
                    className="w-full px-4 py-3 rounded-xl bg-secondary border-0 focus:ring-2 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div className="flex gap-3 pt-4 pb-safe">
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-3 rounded-xl font-semibold bg-secondary text-secondary-foreground hover:bg-accent transition-colors"
                  >
                    {t('common.cancel')}
                  </button>
                  <button
                    onClick={handleAddMedicine}
                    className="flex-1 py-3 rounded-xl font-semibold bg-primary text-primary-foreground hover:bg-primary-dark transition-colors"
                    style={{ boxShadow: 'var(--shadow-primary)' }}
                  >
                    {t('common.add')}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SchedulePage;
