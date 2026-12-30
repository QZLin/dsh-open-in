/**
 * dsh-open-in client plugin: the browser half. Its surfaces:
 *
 * - Workspace and session context menus: registers one action per target,
 *   with session actions resolving the session's current working directory.
 * - Workspace overflow-menu rows: registers into the harness's
 *   `sidebar.workspaces.row-menu` slot, with zh/en dictionaries.
 * - Settings → Plugins card: a structured targets editor (add / edit /
 *   remove) registered into the `settings.plugin.item` slot. The card uses
 *   the openIn Remote (`list`/`save`) to read and persist its owner settings
 *   namespace, which keeps the host's live configuration source authoritative.
 */
import type { Context as ClientContext } from '@deepseek-ai/cordis';
declare module '@deepseek-ai/dsh-client-ui-slots/client' {
    interface SlotMap {
        /** Pre-0.3 Settings → Plugins extension point. */
        'settings.plugin.item': {
            kind: 'keyed';
            scope: 'root';
            owner: {
                children?: never;
            };
        };
    }
}
/** Required services: slots, the gateway Remote face, and locale. */
export declare const inject: string[];
/**
 * Compose workspace/session menu actions and the settings card.
 * @param ctx - client root context.
 */
export declare function apply(ctx: ClientContext): void;
