# Technology note: Blazor and Razor components

Optional. Load only when the user interface under observation is built with Blazor or Razor components, after `examples/reading-screens.md`. This note maps that stack's constructs onto the rows of that example. It adds nothing to the model: no concept kind, no relation, no evidence kind, no layer. Everything below is IMPLEMENTATION evidence anchored under `ui/...` unless the row says otherwise, and INFERRED is the standing it earns on its own.

The pattern for any future technology note is the same: one table from construct to row, one list of what the stack cannot tell you, nothing else.

## Constructs and where they go

| construct | it is | record | anchor |
| --- | --- | --- | --- |
| `@page "/orders/{Id:int}"` on a component | a screen and what it is about | a VIEW concept; the route parameter is evidence for `View READS Order` | `ui/Component/OrdersPage` |
| a layout component and its navigation menu | the set of screens a user can reach | one VIEW per routed component the menu names; a menu entry guarded by role is `ui` evidence on `View REQUIRES Authority`-shaped statements | `ui/Component/NavMenu` |
| `<AuthorizeView Roles="Manager">` or `[Authorize(Policy = "...")]` on a page or around a control | the UI layer's opinion about a permission | a bearing at `ui` on the one rule `Action REQUIRES Authority`; the policy class the attribute names is separate `app` evidence on the same rule | `ui/Component/...`, `app/Symbol/<PolicyName>` |
| `disabled="@(!CanApprove)"`, `@if (order.State == OrderState.Approved) { ... }` | conditional availability or visibility | follow the expression to what it reads; the condition is a candidate `State FORBIDS Action` or `Action REQUIRES Authority`, never a rule by itself | `ui/Component/...` |
| `@onclick="Approve"`, an `EventCallback`, a code-behind handler in `.razor.cs` | the action the screen offers and what it does | an ACTION concept and `View READS Action`; what the handler calls is where `TRIGGERS`, `RECORDS_IN` and `REQUIRES` come from, and that service is `app` evidence when it runs on the server | `ui/Component/...`, `app/Symbol/<Service>` |
| `<EditForm Model="order">` with `<DataAnnotationsValidator />` and `[Required]`, `[Range]` on the model class | validation | one RULE statement per rule about the entity; the annotated class is `app` evidence when the server validates the same class and `ui` evidence when only the client does; `<ValidationMessage For="...">` wording goes in the excerpt | `ui/Component/...`, `app/Symbol/<ModelClass>` |
| a grid component with columns (`QuickGrid`, `<PropertyColumn Property="...">`, or a third-party grid) | what the screen shows | `View READS Entity`; a column is a `HAS` only when the schema also shows the part | `ui/Component/...` |
| `NavigationManager.NavigateTo(...)` after an action | navigation | a statement about the two views; no relation | `ui/Component/...` |
| `@inject IOrderService`, `HttpClient` calls | the boundary the screen talks across | the service or API operation is `app` or CONTRACT evidence for what the screen reads or does | `app/Symbol/...`, `app/Operation/...` |
| `[CascadingParameter] Task<AuthenticationState>`, `AuthenticationStateProvider` | the authority the screen consults | evidence for which AUTHORITY concepts exist and are checked at `ui` | `ui/Component/...` |
| `@rendermode`, `@attribute [StreamRendering]`, prerendering, circuits | how the screen is delivered | presentation; nothing in the model | none |
| a component test (bUnit) | a demonstration of UI behaviour | TEST evidence, `ui/Test/<Name>`, for what the test asserts | `ui/Test/...` |
| an end-to-end test project using Playwright for .NET | browser tooling the workspace already has, and demonstrations of behaviour | TEST evidence for what each test asserts; the presence of the package answers the tooling question in `reading-screens.md` | `tests/Test/...` |

## What this stack cannot tell you

- Whether the server enforces what the component hides. `AuthorizeView` and a `disabled` attribute are the UI layer's opinion; the policy, the controller or endpoint attribute and the database grant are separate layers with separate anchors, and the enforcement-layer matrix exists to show where they disagree or are silent.
- Whether a validation attribute runs on the server. The same annotated class may be validated in the browser only; read where the class is validated before anchoring at `app`.
- What a user sees. Component source tells you what could render; a screenshot or an observation on a copy tells you what did, for one account at one moment.
- Anything about the database. A component that shows a field is not evidence that a column exists; the migration or the table is.
