const API = "http://127.0.0.1:5000"

export const getPatients = async () => {
  const r = await fetch(API + "/patients/")
  return r.json()
}

export const addPatient = async (data) => {
  await fetch(API + "/patients/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
}

export const deletePatient = async (id) => {
  await fetch(API + "/patients/" + id, { method: "DELETE" })
}

export const updatePatient = async (id, data) => {
  await fetch(API + "/patients/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
}