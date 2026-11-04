declare module 'resource:///org/gnome/shell/extensions/extension.js' {
    export class Extension {
        getSettings(schema?: string): any;
        dir: any;
        uuid: string;
    }
}
declare module 'resource:///org/gnome/shell/ui/main.js' {
    export const panel: any;
}
declare module 'resource:///org/gnome/shell/ui/panelMenu.js' {
    export class Button {
        constructor(
            menuAlignment: number,
            name: string,
            dontCreateMenu?: boolean
        );
        add_child(actor: any): void;
        menu: any;
        destroy(): void;
    }
}
declare module 'gi://St' {
    const St: any;
    export default St;
}
declare module 'gi://Gio' {
    const Gio: any;
    export default Gio;
}
