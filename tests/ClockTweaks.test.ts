import { describe, it, expect, beforeEach, vi } from 'vitest';
import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js';
import { ClockTweaks } from '../src/features/panel/ClockTweaks.js';

describe('ClockTweaks Feature', () => {
    let mockExtension: Extension;
    let feature: ClockTweaks;

    beforeEach(() => {
        // Reset mocks between tests
        vi.clearAllMocks();
        mockExtension = new Extension();
        feature = new ClockTweaks(mockExtension);
    });

    it('should fetch settings on enable', () => {
        feature.enable();

        // Verify that the feature asks the extension for its settings
        expect(mockExtension.getSettings).toHaveBeenCalledOnce();
    });

    it('should clean up cleanly on disable', () => {
        feature.enable();
        feature.disable();

        // In a full test, verify that settings.disconnect(id) is called
        // and UI elements are restored to their original parents.
        expect(feature['_settings']).toBeNull();
    });
});
