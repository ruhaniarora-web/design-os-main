import data from '@/../product/sections/contacts/data.json'
import { ContactsDashboard } from './components/ContactsDashboard'

export default function ContactsViewPreview() {
  return (
    <ContactsDashboard
      contacts={data.contacts as any}
      contactTypes={data.contactTypes as any}
      sectors={data.sectors as any}
      locations={data.locations as any}
      allTags={data.allTags as any}
      onContactClick={(id) => console.log('Open contact detail:', id)}
      onContactClose={() => console.log('Close contact detail')}
      onAddContact={(contact) => console.log('Add contact:', contact)}
      onEditContact={(id, updates) => console.log('Edit contact:', id, updates)}
      onDeleteContact={(id) => console.log('Delete contact:', id)}
      onFilterChange={(filters) => console.log('Filters changed:', filters)}
      onExport={(ids) => console.log('Export:', ids)}
      onBulkEmail={(ids) => console.log('Bulk email:', ids)}
      onBulkTag={(ids, tag) => console.log('Bulk tag:', ids, tag)}
      onBulkDelete={(ids) => console.log('Bulk delete:', ids)}
    />
  )
}
