
// this file is generated — do not edit it


/// <reference types="@sveltejs/kit" />

/**
 * Environment variables [loaded by Vite](https://vitejs.dev/guide/env-and-mode.html#env-files) from `.env` files and `process.env`. Like [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private), this module cannot be imported into client-side code. This module only includes variables that _do not_ begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) _and do_ start with [`config.kit.env.privatePrefix`](https://svelte.dev/docs/kit/configuration#env) (if configured).
 * 
 * _Unlike_ [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private), the values exported from this module are statically injected into your bundle at build time, enabling optimisations like dead code elimination.
 * 
 * ```ts
 * import { API_KEY } from '$env/static/private';
 * ```
 * 
 * Note that all environment variables referenced in your code should be declared (for example in an `.env` file), even if they don't have a value until the app is deployed:
 * 
 * ```
 * MY_FEATURE_FLAG=""
 * ```
 * 
 * You can override `.env` values from the command line like so:
 * 
 * ```sh
 * MY_FEATURE_FLAG="enabled" npm run dev
 * ```
 */
declare module '$env/static/private' {
	export const SUPABASE_URL: string;
	export const SUPABASE_ANON_KEY: string;
	export const AI_AGENT: string;
	export const ALLUSERSPROFILE: string;
	export const ANTHROPIC_BASE_URL: string;
	export const API_TIMEOUT_MS: string;
	export const APPDATA: string;
	export const BUN_CONFIG_CONNECT_ATTEMPT_DELAY_MS: string;
	export const BUN_ENABLE_CRASH_REPORTING: string;
	export const ChocolateyInstall: string;
	export const ChocolateyLastPathUpdate: string;
	export const CLAUDECODE: string;
	export const CLAUDE_AGENT_SDK_MCP_NO_PREFIX: string;
	export const CLAUDE_AGENT_SDK_VERSION: string;
	export const CLAUDE_CODE_ACCOUNT_UUID: string;
	export const CLAUDE_CODE_CHILD_NOTES_DIR: string;
	export const CLAUDE_CODE_CHILD_SESSION: string;
	export const CLAUDE_CODE_DESKTOP_APP_VERSION: string;
	export const CLAUDE_CODE_DISABLE_CRON: string;
	export const CLAUDE_CODE_DISABLE_TERMINAL_TITLE: string;
	export const CLAUDE_CODE_EAGER_FLUSH: string;
	export const CLAUDE_CODE_EMIT_STARTUP_TIMING: string;
	export const CLAUDE_CODE_EMIT_TOOL_USE_SUMMARIES: string;
	export const CLAUDE_CODE_ENABLE_ASK_USER_QUESTION_TOOL: string;
	export const CLAUDE_CODE_ENABLE_SDK_FILE_CHECKPOINTING: string;
	export const CLAUDE_CODE_ENTRYPOINT: string;
	export const CLAUDE_CODE_EXECPATH: string;
	export const CLAUDE_CODE_HOST_SESSION_ID: string;
	export const CLAUDE_CODE_HOST_SHORT_SCRATCHPAD: string;
	export const CLAUDE_CODE_HOST_SHORT_TEMP_DIRS: string;
	export const CLAUDE_CODE_MESSAGING_SOCKET: string;
	export const CLAUDE_CODE_MESSAGING_TOKEN: string;
	export const CLAUDE_CODE_ORGANIZATION_UUID: string;
	export const CLAUDE_CODE_REPORT_FINDINGS: string;
	export const CLAUDE_CODE_SDK_HAS_HOST_AUTH_REFRESH: string;
	export const CLAUDE_CODE_SESSION_ATTENDED: string;
	export const CLAUDE_CODE_SESSION_ID: string;
	export const CLAUDE_CODE_SIMPLE: string;
	export const CLAUDE_CODE_STARTER_READS_FOLDER_SETTINGS: string;
	export const CLAUDE_CODE_STARTUP_FAILURE_RESULTS: string;
	export const CLAUDE_CODE_TERMINAL_MCP_TOOLS: string;
	export const CLAUDE_CODE_USER_EMAIL: string;
	export const CLAUDE_EFFORT: string;
	export const CLAUDE_PID: string;
	export const CLAUDE_PREVIEW_CLASSIFIER_FLOOR: string;
	export const COLOR: string;
	export const COMMONPROGRAMFILES: string;
	export const CommonProgramW6432: string;
	export const COMPUTERNAME: string;
	export const COMSPEC: string;
	export const COREPACK_ENABLE_AUTO_PIN: string;
	export const DISABLE_AUTOUPDATER: string;
	export const DISABLE_MICROCOMPACT: string;
	export const dp0: string;
	export const DriverData: string;
	export const EDITOR: string;
	export const EXEPATH: string;
	export const GIT_EDITOR: string;
	export const HOME: string;
	export const HOMEDRIVE: string;
	export const HOMEPATH: string;
	export const IMPECCABLE_SESSION_ID: string;
	export const INIT_CWD: string;
	export const LOCALAPPDATA: string;
	export const LOGONSERVER: string;
	export const MCP_CONNECTION_NONBLOCKING: string;
	export const MCP_SERVER_CONNECTION_BATCH_SIZE: string;
	export const mingw64: string;
	export const MSYSTEM: string;
	export const NODE: string;
	export const NoDefaultCurrentDirectoryInExePath: string;
	export const NODE_ENV: string;
	export const NODE_USE_SYSTEM_CA: string;
	export const npm_command: string;
	export const npm_config_cache: string;
	export const npm_config_globalconfig: string;
	export const npm_config_global_ignore_file: string;
	export const npm_config_global_prefix: string;
	export const npm_config_init_module: string;
	export const npm_config_local_prefix: string;
	export const npm_config_node_gyp: string;
	export const npm_config_noproxy: string;
	export const npm_config_npm_version: string;
	export const npm_config_prefix: string;
	export const npm_config_userconfig: string;
	export const npm_config_user_agent: string;
	export const npm_execpath: string;
	export const npm_lifecycle_event: string;
	export const npm_lifecycle_script: string;
	export const npm_node_execpath: string;
	export const npm_package_json: string;
	export const npm_package_name: string;
	export const npm_package_version: string;
	export const NUMBER_OF_PROCESSORS: string;
	export const OLDPWD: string;
	export const OneDrive: string;
	export const OPENSSL_CONF: string;
	export const OS: string;
	export const PATH: string;
	export const PATHEXT: string;
	export const PLINK_PROTOCOL: string;
	export const POWERSHELL_DISTRIBUTION_CHANNEL: string;
	export const PROCESSOR_ARCHITECTURE: string;
	export const PROCESSOR_IDENTIFIER: string;
	export const PROCESSOR_LEVEL: string;
	export const PROCESSOR_REVISION: string;
	export const ProgramData: string;
	export const PROGRAMFILES: string;
	export const ProgramW6432: string;
	export const PROMPT: string;
	export const PSModulePath: string;
	export const PUBLIC: string;
	export const PWD: string;
	export const PYTHONDONTWRITEBYTECODE: string;
	export const SHELL: string;
	export const SHLVL: string;
	export const SYSTEMDRIVE: string;
	export const SYSTEMROOT: string;
	export const TEMP: string;
	export const TERM: string;
	export const TMP: string;
	export const USERDOMAIN: string;
	export const USERDOMAIN_ROAMINGPROFILE: string;
	export const USERNAME: string;
	export const USERPROFILE: string;
	export const USE_LOCAL_OAUTH: string;
	export const USE_STAGING_OAUTH: string;
	export const WINDIR: string;
	export const _: string;
	export const __PSLockDownPolicy: string;
}

/**
 * Similar to [`$env/static/private`](https://svelte.dev/docs/kit/$env-static-private), except that it only includes environment variables that begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) (which defaults to `PUBLIC_`), and can therefore safely be exposed to client-side code.
 * 
 * Values are replaced statically at build time.
 * 
 * ```ts
 * import { PUBLIC_BASE_URL } from '$env/static/public';
 * ```
 */
declare module '$env/static/public' {
	
}

/**
 * This module provides access to runtime environment variables, as defined by the platform you're running on. For example if you're using [`adapter-node`](https://github.com/sveltejs/kit/tree/main/packages/adapter-node) (or running [`vite preview`](https://svelte.dev/docs/kit/cli)), this is equivalent to `process.env`. This module only includes variables that _do not_ begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) _and do_ start with [`config.kit.env.privatePrefix`](https://svelte.dev/docs/kit/configuration#env) (if configured).
 * 
 * This module cannot be imported into client-side code.
 * 
 * ```ts
 * import { env } from '$env/dynamic/private';
 * console.log(env.DEPLOYMENT_SPECIFIC_VARIABLE);
 * ```
 * 
 * > [!NOTE] In `dev`, `$env/dynamic` always includes environment variables from `.env`. In `prod`, this behavior will depend on your adapter.
 */
declare module '$env/dynamic/private' {
	export const env: {
		SUPABASE_URL: string;
		SUPABASE_ANON_KEY: string;
		AI_AGENT: string;
		ALLUSERSPROFILE: string;
		ANTHROPIC_BASE_URL: string;
		API_TIMEOUT_MS: string;
		APPDATA: string;
		BUN_CONFIG_CONNECT_ATTEMPT_DELAY_MS: string;
		BUN_ENABLE_CRASH_REPORTING: string;
		ChocolateyInstall: string;
		ChocolateyLastPathUpdate: string;
		CLAUDECODE: string;
		CLAUDE_AGENT_SDK_MCP_NO_PREFIX: string;
		CLAUDE_AGENT_SDK_VERSION: string;
		CLAUDE_CODE_ACCOUNT_UUID: string;
		CLAUDE_CODE_CHILD_NOTES_DIR: string;
		CLAUDE_CODE_CHILD_SESSION: string;
		CLAUDE_CODE_DESKTOP_APP_VERSION: string;
		CLAUDE_CODE_DISABLE_CRON: string;
		CLAUDE_CODE_DISABLE_TERMINAL_TITLE: string;
		CLAUDE_CODE_EAGER_FLUSH: string;
		CLAUDE_CODE_EMIT_STARTUP_TIMING: string;
		CLAUDE_CODE_EMIT_TOOL_USE_SUMMARIES: string;
		CLAUDE_CODE_ENABLE_ASK_USER_QUESTION_TOOL: string;
		CLAUDE_CODE_ENABLE_SDK_FILE_CHECKPOINTING: string;
		CLAUDE_CODE_ENTRYPOINT: string;
		CLAUDE_CODE_EXECPATH: string;
		CLAUDE_CODE_HOST_SESSION_ID: string;
		CLAUDE_CODE_HOST_SHORT_SCRATCHPAD: string;
		CLAUDE_CODE_HOST_SHORT_TEMP_DIRS: string;
		CLAUDE_CODE_MESSAGING_SOCKET: string;
		CLAUDE_CODE_MESSAGING_TOKEN: string;
		CLAUDE_CODE_ORGANIZATION_UUID: string;
		CLAUDE_CODE_REPORT_FINDINGS: string;
		CLAUDE_CODE_SDK_HAS_HOST_AUTH_REFRESH: string;
		CLAUDE_CODE_SESSION_ATTENDED: string;
		CLAUDE_CODE_SESSION_ID: string;
		CLAUDE_CODE_SIMPLE: string;
		CLAUDE_CODE_STARTER_READS_FOLDER_SETTINGS: string;
		CLAUDE_CODE_STARTUP_FAILURE_RESULTS: string;
		CLAUDE_CODE_TERMINAL_MCP_TOOLS: string;
		CLAUDE_CODE_USER_EMAIL: string;
		CLAUDE_EFFORT: string;
		CLAUDE_PID: string;
		CLAUDE_PREVIEW_CLASSIFIER_FLOOR: string;
		COLOR: string;
		COMMONPROGRAMFILES: string;
		CommonProgramW6432: string;
		COMPUTERNAME: string;
		COMSPEC: string;
		COREPACK_ENABLE_AUTO_PIN: string;
		DISABLE_AUTOUPDATER: string;
		DISABLE_MICROCOMPACT: string;
		dp0: string;
		DriverData: string;
		EDITOR: string;
		EXEPATH: string;
		GIT_EDITOR: string;
		HOME: string;
		HOMEDRIVE: string;
		HOMEPATH: string;
		IMPECCABLE_SESSION_ID: string;
		INIT_CWD: string;
		LOCALAPPDATA: string;
		LOGONSERVER: string;
		MCP_CONNECTION_NONBLOCKING: string;
		MCP_SERVER_CONNECTION_BATCH_SIZE: string;
		mingw64: string;
		MSYSTEM: string;
		NODE: string;
		NoDefaultCurrentDirectoryInExePath: string;
		NODE_ENV: string;
		NODE_USE_SYSTEM_CA: string;
		npm_command: string;
		npm_config_cache: string;
		npm_config_globalconfig: string;
		npm_config_global_ignore_file: string;
		npm_config_global_prefix: string;
		npm_config_init_module: string;
		npm_config_local_prefix: string;
		npm_config_node_gyp: string;
		npm_config_noproxy: string;
		npm_config_npm_version: string;
		npm_config_prefix: string;
		npm_config_userconfig: string;
		npm_config_user_agent: string;
		npm_execpath: string;
		npm_lifecycle_event: string;
		npm_lifecycle_script: string;
		npm_node_execpath: string;
		npm_package_json: string;
		npm_package_name: string;
		npm_package_version: string;
		NUMBER_OF_PROCESSORS: string;
		OLDPWD: string;
		OneDrive: string;
		OPENSSL_CONF: string;
		OS: string;
		PATH: string;
		PATHEXT: string;
		PLINK_PROTOCOL: string;
		POWERSHELL_DISTRIBUTION_CHANNEL: string;
		PROCESSOR_ARCHITECTURE: string;
		PROCESSOR_IDENTIFIER: string;
		PROCESSOR_LEVEL: string;
		PROCESSOR_REVISION: string;
		ProgramData: string;
		PROGRAMFILES: string;
		ProgramW6432: string;
		PROMPT: string;
		PSModulePath: string;
		PUBLIC: string;
		PWD: string;
		PYTHONDONTWRITEBYTECODE: string;
		SHELL: string;
		SHLVL: string;
		SYSTEMDRIVE: string;
		SYSTEMROOT: string;
		TEMP: string;
		TERM: string;
		TMP: string;
		USERDOMAIN: string;
		USERDOMAIN_ROAMINGPROFILE: string;
		USERNAME: string;
		USERPROFILE: string;
		USE_LOCAL_OAUTH: string;
		USE_STAGING_OAUTH: string;
		WINDIR: string;
		_: string;
		__PSLockDownPolicy: string;
		[key: `PUBLIC_${string}`]: undefined;
		[key: `${string}`]: string | undefined;
	}
}

/**
 * Similar to [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private), but only includes variables that begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) (which defaults to `PUBLIC_`), and can therefore safely be exposed to client-side code.
 * 
 * Note that public dynamic environment variables must all be sent from the server to the client, causing larger network requests — when possible, use `$env/static/public` instead.
 * 
 * ```ts
 * import { env } from '$env/dynamic/public';
 * console.log(env.PUBLIC_DEPLOYMENT_SPECIFIC_VARIABLE);
 * ```
 */
declare module '$env/dynamic/public' {
	export const env: {
		[key: `PUBLIC_${string}`]: string | undefined;
	}
}
