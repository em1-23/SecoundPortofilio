const files = import.meta.glob('./Photes/**/*.{png,jpg,jpeg,JPG,svg,webp,gif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export function imgUrl(path) {
  if (!path) return ''
  const name = path.split('/').pop().toLowerCase()
  const key = Object.keys(files).find((k) => k.split('/').pop().toLowerCase() === name)
  return key ? files[key] : path
}
