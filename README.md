![meal-planner: planned by AI, paid by a human. My weekly time on lunches and shopping went from about 6 hours to 20–30 minutes (estimate). A sample week on a receipt, the approval question before anything goes into the cart, and 38 items put in the cart in one real run.](assets/hero-time.png)

A weekly lunch planner that runs in [Claude Code](https://code.claude.com/docs). One command plans the meals, writes the recipes and fills a real grocery cart on [Rohlík.cz](https://www.rohlik.cz), a Czech online supermarket. **The order stays with you by design:** you confirm, the agent does the rest. My weekly time on lunches and shopping dropped from about 6 hours to 20–30 minutes.

> **Česky:** Týdenní plánovač obědů v Claude Code. Na příkaz `/plan-week` navrhne jídla, napíše recepty a naplní košík na Rohlíku. Objednávku zkontroluješ a odešleš sám. Pravidla, příkaz i [ukázka plánu](examples/ukazka-planu.md) jsou česky. Z přibližně 6 hodin týdně na 20–30 minut (můj odhad).

## About 6 hours a week, down to 20–30 minutes

| | Before | With the agent |
|---|---|---|
| Planning the week | 20–30 minutes by hand | one command |
| Shopping | 2–3 store trips a week, with travel | review the cart, submit, wait for delivery |
| Recipes and nutrition | not written down | saved every week, with estimated nutrition |
| **My time per week** | **around 6 hours** | **20–30 minutes:** run the agent, approve the meal proposal, read the recipes, check the cart |

All times are my own estimates, not measurements. The saved travel comes from **home delivery**; what the agent adds is the planning, the product selection and filling the cart.

It is a small, complete example of what I care about in AI adoption: a real routine, clear limits on what the agent may do, and a check that those limits hold.

## How it works

![Four steps. 1 Ask: type /plan-week. 2 Plan: meals and recipes from your rules. 3 Approve: Claude asks before it touches your cart. 4 Order: you check the cart and submit it.](assets/steps-receipt.png)

## Architecture

![You run /plan-week in Claude Code. The agent reads CLAUDE.md, the command file, CLAUDE.local.md and recepty/, proposes the meals for your approval, asks before each Rohlík call, searches products and fills the cart through the Rohlík MCP server, and saves the plan to plans/. Permissions in .claude/settings.json are enforced by Claude Code. You review the cart and submit the order.](assets/architecture.svg)

MCP (Model Context Protocol) is the standard that lets the agent use an external service, here the Rohlík product search and cart.

## Where the human decides

You review the cart and place the order yourself. The guardrails behind that are not equally strict:

| Guardrail | How it is enforced |
|---|---|
| Never submit, pay or cancel an order | instruction in `CLAUDE.md` |
| Every Rohlík tool call needs approval | permission rule in `.claude/settings.json` |
| Writing without a prompt is limited to `plans/` | permission rule in `.claude/settings.json` |
| Personal data stays out of git | `.gitignore` |

An instruction guides the model; a permission rule is enforced by Claude Code. The order rule is the former, which is why the approval prompt sits in front of every Rohlík call.

## What was verified

- A real run searched products and added 38 items to a cart, with none failing.
- A fresh copy of the project connected to Rohlík through `.mcp.json`, and the approval prompt appeared even in auto mode.
- Rejecting the "add to cart" prompt left the cart unchanged, and the plan was still saved.
- Reviewing the permissions before publishing turned up rules that did not do what they appeared to do: a file rule that was never applied, and a command header that skipped the prompts. Both are fixed.

Not verified: the narrowed permission set below, and installation on Windows.

I set the requirements, made the decisions and tested it; Claude Code wrote much of the files.

## Try it

You need [Claude Code](https://code.claude.com/docs) (paid Claude plan or API account), a Rohlík.cz account and git.

1. Install Claude Code. On macOS and Linux:

   ```bash
   curl -fsSL https://claude.ai/install.sh | bash
   ```

2. Get the project and start Claude Code in it:

   ```bash
   git clone https://github.com/ovrabe/meal-planner.git
   ```

   ```bash
   cd meal-planner && claude
   ```

3. Answer the first-run questions (arrow keys, then Enter): sign in, trust the folder, and choose **Use this MCP server** for `rohlik`. The cursor starts on the rejecting option.
4. Type `/mcp`, select `rohlik` and sign in. If you also see a Rohlík connector from your Claude account, disable it.
5. Make it yours (below), then type `/plan-week`. For another week add the Monday date: `/plan-week 2027-01-04`.

### Make it yours

Create `CLAUDE.local.md` for your household. It overrides the sample values and is not committed. Keep the Czech headings, the rules are in Czech:

```markdown
## DOMÁCNOST

- Vaří se pro 2 dospělé.
- Alergie a nesnášenlivosti: ořechy.
- Oblíbené kuchyně: italská a asijská.
- Nemáme rádi: houby.
```

Optionally put your favourite recipes in a `recepty/` folder, one file per recipe (the folder is gitignored, so it stays private). The agent prefers them and adapts them to your portions. Nutrition and weekly rhythm are in the `VÝŽIVA` and `PLÁN` sections of `CLAUDE.md`.

### Back up your private files
Your household file, favourite recipes and weekly plans are gitignored, so they never reach this public repo. To keep a copy, create a **separate private** repository, clone it next to this one as `meal-planner-private`, and run `scripts/backup-private.sh`. The script refuses to run if the target is not private or if a file looks like it contains a secret.

### Fewer prompts

To allow search and adding to the cart without asking, and block cart clearing, delivery and payment changes, replace the `permissions` block in `.claude/settings.json`. The `ask` line must go, because it takes priority over `allow`.

```json
{
  "permissions": {
    "allow": [
      "Edit(plans/**)",
      "mcp__rohlik__batch_search_products",
      "mcp__rohlik__get_product_details",
      "mcp__rohlik__get_products_composition_batch",
      "mcp__rohlik__get_cart",
      "mcp__rohlik__add_items_to_cart"
    ],
    "deny": [
      "mcp__rohlik__clear_cart",
      "mcp__rohlik__repeat_order",
      "mcp__rohlik__reserve_timeslot",
      "mcp__rohlik__change_timeslot_checkout",
      "mcp__rohlik__select_delivery_address_checkout",
      "mcp__rohlik__update_payment_method_checkout",
      "mcp__rohlik__cancel_scheduled_task"
    ]
  }
}
```

Check tool names with `/mcp`, they can change. In the default mode, a tool that is not listed still prompts; in auto and bypass modes it does not. These rules apply only to the server from `.mcp.json`, not to a Rohlík connector or plugin.

## Repository

| Path | Purpose |
|---|---|
| `CLAUDE.md` | rules: behaviour, household, nutrition, planning, shopping, output |
| `.claude/commands/plan-week.md` | the `/plan-week` command |
| `.claude/settings.json` | permissions |
| `.mcp.json` | address of the Rohlík MCP server |
| `scripts/build-architecture-diagram.mjs` | draws the architecture diagram |
| `scripts/backup-private.sh` | copies the private files to your own private backup repo |
| `examples/ukazka-planu.md` | illustrative sample plan (Czech) |

## Disclaimer and licence

A personal sample project, not an official product of Rohlík or Anthropic. Nutrition values are model estimates: check the plan and the cart before ordering, especially with allergies. [MIT](LICENSE).
