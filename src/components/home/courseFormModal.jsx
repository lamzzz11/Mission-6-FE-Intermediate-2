import { useState } from 'react'
import Button from '../button.jsx'
import InputField, { SelectField } from '../inputField.jsx'
import Modal from '../modal.jsx'
import { courseCategories, courseImages, instructorAvatars } from '../../data/courses.jsx'

const emptyForm = {
  title: '',
  description: '',
  category: courseCategories[0],
  image: courseImages[0],
  instructorName: '',
  instructorRole: '',
  instructorCompany: '',
  price: '',
  rating: '4',
  reviews: '0',
  durationHours: '4',
}

// Ubah object course -> nilai form (semua string supaya cocok dengan input)
const toFormValues = (course) => ({
  title: course.title,
  description: course.description,
  category: course.category,
  image: course.image,
  instructorName: course.instructor.name,
  instructorRole: course.instructor.role,
  instructorCompany: course.instructor.company,
  price: String(course.price),
  rating: String(course.rating),
  reviews: String(course.reviews),
  durationHours: String(course.durationHours),
})

const validate = (values) => {
  const errors = {}
  if (values.title.trim().length < 3) errors.title = 'Judul kelas minimal 3 karakter'
  if (!values.description.trim()) errors.description = 'Deskripsi wajib diisi'
  if (!values.instructorName.trim()) errors.instructorName = 'Nama instruktur wajib diisi'
  if (!values.instructorRole.trim()) errors.instructorRole = 'Jabatan wajib diisi'
  if (!values.instructorCompany.trim()) errors.instructorCompany = 'Perusahaan wajib diisi'
  if (!(Number(values.price) >= 1000)) errors.price = 'Harga minimal Rp 1.000'
  const rating = Number(values.rating)
  if (values.rating === '' || rating < 0 || rating > 5) errors.rating = 'Rating harus 0 - 5'
  if (!(Number(values.durationHours) > 0)) errors.durationHours = 'Durasi minimal 1 jam'
  if (Number(values.reviews) < 0) errors.reviews = 'Jumlah ulasan tidak boleh minus'
  return errors
}

export default function CourseFormModal({ course, onSubmit, onClose }) {
  const isEdit = Boolean(course)
  const [values, setValues] = useState(isEdit ? toFormValues(course) : emptyForm)
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    // hapus pesan error di field yang sedang diubah
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validate(values)
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors)
      return
    }

    const avatarIndex = courseImages.indexOf(values.image)
    onSubmit({
      ...(isEdit ? course : {}),
      title: values.title.trim(),
      description: values.description.trim(),
      category: values.category,
      image: values.image,
      instructor: {
        name: values.instructorName.trim(),
        role: values.instructorRole.trim(),
        company: values.instructorCompany.trim(),
        avatar: isEdit ? course.instructor.avatar : instructorAvatars[Math.max(avatarIndex, 0)],
      },
      price: Number(values.price),
      rating: Number(values.rating),
      reviews: Number(values.reviews),
      durationHours: Number(values.durationHours),
    })
  }

  return (
    <Modal title={isEdit ? 'Edit Kelas' : 'Tambah Kelas Baru'} onClose={onClose} size="lg">
      <form className="course-form" onSubmit={handleSubmit} noValidate>
        <div className="course-form__body">
          <fieldset className="course-form__thumbs">
            <legend className="field__label">Pilih Thumbnail</legend>
            <div className="thumb-picker">
              {courseImages.map((image, index) => (
                <label key={image} className={`thumb-picker__item${values.image === image ? ' is-selected' : ''}`}>
                  <input type="radio" name="image" value={image} checked={values.image === image} onChange={handleChange} />
                  <img src={image} alt={`Thumbnail ${index + 1}`} />
                </label>
              ))}
            </div>
          </fieldset>

          <InputField
            label="Judul Kelas"
            name="title"
            required
            value={values.title}
            onChange={handleChange}
            error={errors.title}
            placeholder="Contoh: Big 4 Auditor Financial Analyst"
          />

          <div className="field">
            <label className="field__label" htmlFor="course-description">
              Deskripsi<span className="field__required">*</span>
            </label>
            <div className={`field__control field__control--textarea${errors.description ? ' field__control--error' : ''}`}>
              <textarea
                id="course-description"
                className="field__input field__textarea"
                name="description"
                rows={3}
                value={values.description}
                onChange={handleChange}
                placeholder="Ceritakan singkat isi kelas ini"
              />
            </div>
            {errors.description && <p className="field__error">{errors.description}</p>}
          </div>

          <div className="course-form__grid">
            <SelectField
              label="Kategori"
              name="category"
              required
              value={values.category}
              onChange={handleChange}
              options={courseCategories}
            />
            <InputField
              label="Harga (Rp)"
              name="price"
              type="number"
              min="1000"
              step="1000"
              required
              value={values.price}
              onChange={handleChange}
              error={errors.price}
              placeholder="300000"
            />
            <InputField
              label="Nama Instruktur"
              name="instructorName"
              required
              value={values.instructorName}
              onChange={handleChange}
              error={errors.instructorName}
              placeholder="Jenna Ortega"
            />
            <InputField
              label="Jabatan"
              name="instructorRole"
              required
              value={values.instructorRole}
              onChange={handleChange}
              error={errors.instructorRole}
              placeholder="Senior Accountant"
            />
            <InputField
              label="Perusahaan"
              name="instructorCompany"
              required
              value={values.instructorCompany}
              onChange={handleChange}
              error={errors.instructorCompany}
              placeholder="Gojek"
            />
            <InputField
              label="Durasi (jam)"
              name="durationHours"
              type="number"
              min="1"
              required
              value={values.durationHours}
              onChange={handleChange}
              error={errors.durationHours}
            />
            <InputField
              label="Rating (0 - 5)"
              name="rating"
              type="number"
              min="0"
              max="5"
              step="0.5"
              required
              value={values.rating}
              onChange={handleChange}
              error={errors.rating}
            />
            <InputField
              label="Jumlah Ulasan"
              name="reviews"
              type="number"
              min="0"
              value={values.reviews}
              onChange={handleChange}
              error={errors.reviews}
            />
          </div>
        </div>

        <div className="modal__actions">
          <Button variant="outline" onClick={onClose}>
            Batal
          </Button>
          <Button type="submit">{isEdit ? 'Simpan Perubahan' : 'Tambah Kelas'}</Button>
        </div>
      </form>
    </Modal>
  )
}
