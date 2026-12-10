// Nothing is stored in the visitor's browser, and no other host is asked for anything, before the visitor acts (PECR Sch. A1; the
// workspace's docs/legal/STORAGE_LEDGER.md and decision D134). The one exception is our own status page, which the dashboard reads
// on load to show whether the services are up: a first-party read that stores nothing.
import { defineStorageSuite } from '@meddleware/frontend-config/storage'

defineStorageSuite({ home: '/' }, { allowHosts: ['status.meddleware.co.uk'] })
