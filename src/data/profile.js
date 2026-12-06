import defaultPhoto from '../assets/avatars/user.png'

const PHOTO_KEY = 'videobelajar-profile-photo'
export const PHOTO_CHANGE_EVENT = 'videobelajar:profile-photo'
export const MAX_PHOTO_SIZE = 2 * 1024 * 1024

const PROFILE_KEY = 'videobelajar-profile'
export const DEFAULT_PROFILE = {
  name: 'Jennie Ruby Jane',
  email: 'rubyjane@gmail.com',
  gender: 'Perempuan',
  countryCode: '+62',
  phone: '81234567890',
}

export function readProfile() {
  try {
    return { ...DEFAULT_PROFILE, ...JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}') }
  } catch {
    return DEFAULT_PROFILE
  }
}

export function saveProfile(profile) {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
  } catch {
    // Storage can be full or blocked; the saved values still show for this visit.
  }
}

export function readProfilePhoto() {
  try {
    return localStorage.getItem(PHOTO_KEY) || defaultPhoto
  } catch {
    return defaultPhoto
  }
}

export function saveProfilePhoto(dataUrl) {
  try {
    localStorage.setItem(PHOTO_KEY, dataUrl)
  } catch {
    // Storage can be full or blocked; the photo still shows for this visit.
  }
  window.dispatchEvent(new CustomEvent(PHOTO_CHANGE_EVENT, { detail: dataUrl }))
}
