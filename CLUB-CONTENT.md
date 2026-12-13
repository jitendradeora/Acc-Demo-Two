# Club website content

The club’s public site and its publications catalog remain the editorial sources
of truth. The redesign uses a build-time snapshot. Refresh the published HTML
capture, run `python scripts/snapshot-club.py /path/to/capture` (requires lxml
and Pillow), then publish again to deliver updated editorial content. There is
no parallel editable editorial collection in Payload.

- Original article, event, archive and service paths are reused. Entries not
  available in the capture are recorded in `src/club/data/unavailable.json` and
  retain a handoff to the official site. Article images remain linked to their
  original source unless an optimized local copy was made.
- Publication readers stay with the club’s original provider.
- Event, membership and booking submissions open the corresponding original
  form. Contact offers a direct link to the original form and an email-client
  option. The redesign does not collect or store these submissions.
- The newsletter route uses the official club endpoint and displays success
  only when that endpoint confirms it. The official form is offered if the
  upstream integration is unavailable.
