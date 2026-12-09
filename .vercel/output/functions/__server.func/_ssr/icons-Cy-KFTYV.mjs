import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Boxes, S as Building2, a as Shield, f as Languages, g as Compass, h as FlaskConical, m as FolderLock, n as Workflow, o as ScrollText, p as Landmark, r as Users, v as ClipboardCheck } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/icons-Cy-KFTYV.js
var import_jsx_runtime = require_jsx_runtime();
var icons = {
	shield: Shield,
	languages: Languages,
	folder: FolderLock,
	workflow: Workflow,
	landmark: Landmark,
	boxes: Boxes,
	compass: Compass,
	flask: FlaskConical,
	clipboard: ClipboardCheck,
	scroll: ScrollText,
	users: Users,
	building: Building2
};
function SiteIcon({ name, className = "size-5" }) {
	const Icon = icons[name];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
		className,
		strokeWidth: 1.5,
		"aria-hidden": true
	});
}
//#endregion
export { SiteIcon as t };
