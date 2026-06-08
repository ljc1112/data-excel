import axios from 'axios'

const REQUEST_TIMEOUT_MS = 5 * 60 * 1000

const api = axios.create({
  baseURL: '/api/excel',
  timeout: REQUEST_TIMEOUT_MS
})

// Response interceptor: unwrap ApiResponse wrapper and throw on error
api.interceptors.response.use(
  (response) => {
    const payload = response.data
    if (payload && payload.success === false) {
      return Promise.reject(new Error(payload.message || '请求失败'))
    }
    return response
  },
  (error) => Promise.reject(error)
)

export function uploadExcel(file, onProgress) {
  const formData = new FormData()
  formData.append('file', file)

  return api.post('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (event) => {
      if (onProgress && event.total) {
        onProgress(Math.round((event.loaded / event.total) * 100))
      }
    }
  })
}

export function getDocumentList(pageNum = 1, pageSize = 20) {
  return api.get('/document/list', {
    params: { pageNum, pageSize }
  })
}

export function getDocument(id) {
  return api.get(`/document/${id}`)
}

export function loadAllCelldata(docId, sheetId) {
  return api.get(`/document/${docId}/sheet/${sheetId}/all`)
}

export function batchUpdateCells(docId, updates) {
  return api.put(`/document/${docId}/cells/batch`, updates)
}

export function deleteDocument(id) {
  return api.delete(`/document/${id}`)
}
