A SaaS platform for time-based service bookings with master storefronts, appointment scheduling, and CRM functionality.
# Layout
Here is how the application is laid out for the user.
Here are the different pages in the app and their contents
## Page /m/:slug
Public storefront displaying master profile, services list, and booking interface for clients.
Components on the page:
- MasterProfileHeader: Master profile header with avatar, name, city, category, and contact buttons
- MasterDescription: Master bio and service description section
- ServiceGrid: Grid of available services with pricing, duration, and book buttons
- BookingModal: Multi-step booking wizard with service selection, date picker, time slot selection, and client information form
- BookingSuccessModal: Booking confirmation with details, calendar export, and management link
## Page /booking/manage
Token-based booking management page for clients to view and cancel their appointments.
Components on the page:
- BookingDetailsCard: Displays booking information including service, date, time, and master details
- BookingActions: Cancel booking button with confirmation dialog
- CancelConfirmDialog: Confirmation dialog for booking cancellation
## Page /app
Master dashboard showing today's bookings overview and quick access to key features.
Components on the page:
- DashboardHeader: Dashboard title and date selector
- TodayBookingsList: List of today's appointments with time, client, service, and status
- QuickStats: Quick statistics showing total bookings, completed, cancelled, and revenue metrics
- QuickActionButtons: Quick action buttons for adding services, setting schedule, and viewing clients
## Page /app/services
Service management page for creating, editing, and organizing master's services.
Components on the page:
- ServicesHeader: Page title with add new service button
- ServicesTable: Table of services with name, price, duration, category, status, and action buttons
- ServiceFormModal: Form for creating or editing a service with fields for name, price, duration, category, and description
- DeleteServiceDialog: Confirmation dialog for service deletion
## Page /app/schedule
Schedule management page for setting weekly working hours and exceptions.
Components on the page:
- ScheduleHeader: Schedule management title and timezone selector
- WeeklyScheduleForm: Editable table for weekly schedule with days, start/end times, and working status
- ScheduleExceptionsList: List of schedule exceptions and day-off dates with add/remove actions
- AddExceptionModal: Form for adding schedule exception with date, time range, and day-off toggle
## Page /app/bookings
Calendar view of bookings with daily list and management actions.
Components on the page:
- BookingsHeader: Bookings page title with date navigation
- CalendarView: Monthly calendar showing bookings with event indicators
- DailyBookingsList: Detailed list of bookings for selected date with time, client, service, and action buttons
- BookingDetailsModal: Full booking details with client info, service, notes, and management options
- CancelBookingDialog: Confirmation dialog for master to cancel a booking
- RescheduleRequestModal: Form for requesting booking reschedule with date/time selection
## Page /app/clients
CRM page for managing client database with search and visit history.
Components on the page:
- ClientsHeader: Clients page title with search and filter options
- ClientsTable: Table of clients with name, phone, total visits, last visit date, and view details action
- ClientDetailsModal: Client profile with contact information, visit history, booking statistics, and notes
- AddToBlacklistDialog: Confirmation dialog for adding client to blacklist
## Page /app/settings
Master settings page for profile, appearance, notifications, and subscription management.
Components on the page:
- SettingsHeader: Settings page title
- SettingsTabs: Tabbed interface with sections for Profile, Appearance, Notifications, Tariff, and Security
- ProfileForm: Form for editing master profile including name, slug, city, address, description, avatar, and cover image
- AppearanceSettings: Theme selector with preview cards for different color schemes
- CurrentTariffCard: Display current subscription tariff with features and expiration date
- TariffPlansGrid: Grid of available tariff plans with features comparison and upgrade buttons
- ImageUploadModal: Modal for uploading and cropping avatar or cover images
- UpgradeConfirmDialog: Confirmation dialog for tariff upgrade with payment information placeholder
## Page /admin
Placeholder page for future admin panel functionality.
Components on the page:
- AdminNotice: Empty state message indicating admin panel is under development
# Features
Here are the features that have been implemented so far to make the app work.
## Feature BuildInitialApp
Build the initial version of the app.
## Feature TestMasterProfileDisplay
Write tests for the MasterProfileDisplay components.
## Feature TestBookingManagement
Write tests for the BookingManagement components.
## Feature TestDashboardOverview
Write tests for the DashboardOverview components.
## Feature TestDashboardActions
Write tests for the DashboardActions components.
## Feature TestServiceManagement
Write tests for the ServiceManagement components.
## Feature TestServiceDeletion
Write tests for the ServiceDeletion components.
## Feature TestWeeklySchedule
Write tests for the WeeklySchedule components.
## Feature TestScheduleExceptions
Write tests for the ScheduleExceptions components.
## Feature TestBookingsCalendar
Write tests for the BookingsCalendar components.
## Feature TestBookingDetails
Write tests for the BookingDetails components.
## Feature TestBookingCancellation
Write tests for the BookingCancellation components.
## Feature TestBookingReschedule
Write tests for the BookingReschedule components.
## Feature TestClientList
Write tests for the ClientList components.
## Feature TestClientDetails
Write tests for the ClientDetails components.
## Feature TestClientBlacklist
Write tests for the ClientBlacklist components.
## Feature TestProfileSettings
Write tests for the ProfileSettings components.
## Feature TestProfileImages
Write tests for the ProfileImages components.
## Feature TestAppearanceSettings
Write tests for the AppearanceSettings components.
## Feature TestTariffDisplay
Write tests for the TariffDisplay components.
## Feature TestTariffUpgrade
Write tests for the TariffUpgrade components.
## Feature TestAdminPlaceholder
Write tests for the AdminPlaceholder components.
## Feature FixHomepageRouting
Fix the 404 error by ensuring the app has a proper homepage route and all necessary pages are correctly configured.
## Feature FixAuthentication
Remove Google and email login options that were added incorrectly and ensure only Telegram authentication is implemented as specified in the original requirements.
## Feature FixTelegramAuth
Fix the Telegram authentication flow to properly handle user login instead of showing an authentication required message.
## Feature ImplementAuthentication
Add proper Telegram authentication flow and fix authorization issues preventing the user from accessing master cabinet features like adding services.