import { useEffect, useState } from 'react'
import Button from '../button.jsx'
import CourseCard from '../courseCard.jsx'
import CategoryTabs from './categoryTabs.jsx'
import ConfirmDeleteModal from './confirmDeleteModal.jsx'
import CourseFormModal from './courseFormModal.jsx'

export default function CourseSection({ id, title, subtitle, categories, courses, onAdd, onUpdate, onDelete }) {
  const [activeCategory, setActiveCategory] = useState(categories[0])
  // null = form tertutup, { course: null } = tambah, { course } = edit
  const [form, setForm] = useState(null)
  const [courseToDelete, setCourseToDelete] = useState(null)
  const [toast, setToast] = useState(null)

  // Notifikasi hilang otomatis setelah 3 detik
  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 3000)
    return () => clearTimeout(timer)
  }, [toast])

  const visibleCourses =
    activeCategory === categories[0] ? courses : courses.filter((course) => course.category === activeCategory)

  const closeForm = () => setForm(null)
  const closeDelete = () => setCourseToDelete(null)

  const handleSubmit = (course) => {
    if (form?.course) {
      onUpdate(course)
      setToast({ type: 'success', message: `Kelas "${course.title}" berhasil diperbarui` })
    } else {
      onAdd(course)
      // tampilkan kategori kelas baru supaya langsung terlihat
      if (activeCategory !== categories[0] && activeCategory !== course.category) setActiveCategory(categories[0])
      setToast({ type: 'success', message: `Kelas "${course.title}" berhasil ditambahkan` })
    }
    closeForm()
  }

  const handleConfirmDelete = () => {
    onDelete(courseToDelete.id)
    setToast({ type: 'danger', message: `Kelas "${courseToDelete.title}" telah dihapus` })
    closeDelete()
  }

  return (
    <section className="courses" id={id}>
      <div className="courses__header">
        <div className="section-heading">
          <h2 className="section-heading__title">{title}</h2>
          <p className="section-heading__subtitle">{subtitle}</p>
        </div>
        <Button className="courses__add" onClick={() => setForm({ course: null })}>
          <span aria-hidden="true">+</span> Tambah Kelas
        </Button>
      </div>

      <CategoryTabs categories={categories} activeCategory={activeCategory} onChange={setActiveCategory} />

      <p className="courses__count">
        Menampilkan <strong>{visibleCourses.length}</strong> dari {courses.length} kelas
      </p>

      {visibleCourses.length ? (
        <div className="course-grid">
          {visibleCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onEdit={() => setForm({ course })}
              onDelete={() => setCourseToDelete(course)}
            />
          ))}
        </div>
      ) : (
        <div className="courses__empty">
          <p>Belum ada kelas di kategori ini.</p>
          <Button variant="secondary" onClick={() => setForm({ course: null })}>
            Tambah Kelas Pertama
          </Button>
        </div>
      )}

      {form && <CourseFormModal course={form.course} onSubmit={handleSubmit} onClose={closeForm} />}
      {courseToDelete && (
        <ConfirmDeleteModal course={courseToDelete} onConfirm={handleConfirmDelete} onClose={closeDelete} />
      )}
      {toast && (
        <div className={`toast toast--${toast.type}`} role="status">
          {toast.message}
        </div>
      )}
    </section>
  )
}
