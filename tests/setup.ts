import { vi } from 'vitest';

// Mock the Extension base class
vi.mock('resource:///org/gnome/shell/extensions/extension.js', () => ({
    Extension: class {
        getSettings = vi.fn(() => ({
            connect: vi.fn(() => 123), // Returns a mock signal ID
            disconnect: vi.fn(),
            get_string: vi.fn(() => 'right')
        }));
    }
}));

// Mock GNOME Shell's Main UI
vi.mock('resource:///org/gnome/shell/ui/main.js', () => ({
    panel: {
        statusArea: {
            dateMenu: {
                container: { get_parent: vi.fn(), remove_child: vi.fn() }
            }
        },
        _leftBox: { insert_child_at_index: vi.fn() },
        _centerBox: { insert_child_at_index: vi.fn() },
        _rightBox: { insert_child_at_index: vi.fn() }
    }
}));

// Mock GObject Introspection libraries
vi.mock('gi://Gio', () => ({ default: { Settings: class {} } }));
vi.mock('gi://St', () => ({ default: { Icon: class {} } }));
