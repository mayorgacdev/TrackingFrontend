import type { ChangeEvent } from 'react'
import type { Tenant } from '../constants/tenants.js'

type Props = {
  tenants: Tenant[]
  value: string
  onChange: (tenantId: string) => void
}

export function TenantSelector({ tenants, value, onChange }: Props) {
  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onChange(event.target.value)
  }

  return (
    <div className="tenant-switcher" data-testid="tenant-selector">
      <p className="tenant-switcher__eyebrow">Selecciona el tenant</p>
      <p className="tenant-switcher__description">
        Los registros y confirmaciones se enviarán dentro del entorno elegido.
      </p>
      <label className="field tenant-switcher__field">
        <span className="field__label">Tenant activo</span>
        <div className="field__control field__control--select">
          <select value={value} onChange={handleChange} aria-label="Seleccionar tenant">
            {tenants.map((tenant) => (
              <option key={tenant.id} value={tenant.id}>
                {tenant.name}
              </option>
            ))}
          </select>
        </div>
      </label>
    </div>
  )
}
