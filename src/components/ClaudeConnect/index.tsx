import React, { useState } from 'react';

/**
 * Quick-connect buttons for Claude, as in the Voice MCP panel in the DronaHQ app.
 *  - mode="app": "Open Claude" copies the server URL and opens the Claude desktop app on Connectors.
 *  - mode="web": "Add to claude.ai" opens Add custom connector with the name and URL filled in.
 * Neither link carries a token; Claude signs in through the MCP server's OAuth flow.
 * Layout, tabs and steps live in the doc page, so they follow the docs' own styling.
 */

const CLAUDE_DESKTOP_CONNECTORS_LINK = 'claude://claude.ai/customize/connectors';
const CLAUDE_DOWNLOAD_LINK = 'https://claude.ai/download';

const claudeWebConnectorLink = (url: string, name: string) =>
  `https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=${encodeURIComponent(
    name.trim()
  )}&connectorUrl=${encodeURIComponent(url)}`;

type Launch = 'opened' | 'missing';

/**
 * Browsers don't say whether a claude:// handler is installed, so try the link and watch the
 * page: still visible after `waitMs` means nothing took the link. A browser's own "Open
 * Claude?" prompt takes focus, so that counts as opened. Call from a click handler.
 */
const launchClaudeDesktop = (href: string, waitMs = 1500): Promise<Launch> =>
  new Promise((resolve) => {
    let settled = false;
    const finish = (result: Launch) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      window.removeEventListener('blur', onAway);
      document.removeEventListener('visibilitychange', onAway);
      resolve(result);
    };
    const onAway = () => {
      if (document.visibilityState === 'hidden' || !document.hasFocus()) finish('opened');
    };
    const timer = window.setTimeout(() => {
      finish(document.visibilityState === 'visible' ? 'missing' : 'opened');
    }, waitMs);
    window.addEventListener('blur', onAway);
    document.addEventListener('visibilitychange', onAway);
    window.location.href = href;
  });

type Props = {
  mode: 'app' | 'web';
  /** MCP server URL. */
  url: string;
  /** Connector name Claude shows. */
  name?: string;
};

export default function ClaudeConnect({ mode, url, name = 'DronaHQ Voice' }: Props) {
  const [state, setState] = useState<'idle' | 'opening' | 'opened' | 'missing'>('idle');

  if (mode === 'web') {
    return (
      <p>
        <a
          className="button button--primary"
          href={claudeWebConnectorLink(url, name)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Add to claude.ai
        </a>
      </p>
    );
  }

  const openApp = async () => {
    setState('opening');
    // Copy first, while the click still counts as a user gesture. If the clipboard is
    // blocked, the URL is still on the page to copy by hand.
    try {
      void navigator.clipboard.writeText(url).catch(() => {});
    } catch (e) {
      // Clipboard unavailable.
    }
    setState(await launchClaudeDesktop(CLAUDE_DESKTOP_CONNECTORS_LINK));
  };

  return (
    <>
      <p>
        <button
          type="button"
          className="button button--primary"
          disabled={state === 'opening'}
          onClick={() => {
            void openApp();
          }}
        >
          Open Claude
        </button>
      </p>
      {state === 'opened' && (
        <div className="alert alert--success" role="status">
          Opened Claude and copied the server URL. Paste it in Add custom connector.
        </div>
      )}
      {state === 'missing' && (
        <div className="alert alert--warning" role="status">
          The Claude desktop app isn't installed on this computer.{' '}
          <a href={CLAUDE_DOWNLOAD_LINK} target="_blank" rel="noopener noreferrer">
            Download Claude
          </a>{' '}
          and try again, or use the Claude Web tab.
        </div>
      )}
    </>
  );
}
