export type Tenant = {
  id: string
  identifier: string
  name: string
}

export const TRACKING_HOST =
  import.meta.env.VITE_TRACKING_HOST ?? 'http://localhost:5168'

export const TENANTS: Tenant[] = [
  {
    id: 'NicaraguaAwbox',
    identifier: 'fc78c08e-73ff-4929-bb2d-55e5604c32c4',
    name: 'Nicaragua Awbox',
  },
  {
    id: 'NicaraguaBox',
    identifier: '0d2aa867-df79-4780-a833-d7d2ef0b88a5',
    name: 'Nicaragua Box',
  },
]
