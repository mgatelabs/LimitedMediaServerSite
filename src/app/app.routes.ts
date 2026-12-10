import { Routes } from '@angular/router';
// Books
import { BookListingComponent } from './book-listing/book-listing.component';
import { ChapterListingComponent } from './chapter-listing/chapter-listing.component';
import { ImageListingComponent } from './image-listing/image-listing.component';
import { BookEntryComponent } from './book-entry/book-entry.component';
import { BookBookmarkListingComponent } from './book-bookmark-listing/book-bookmark-listing.component';
import { BookKeyListingComponent } from './book-key-listing/book-key-listing.component';
import { BookKeyEntryComponent } from './book-key-entry/book-key-entry.component';
// Plugins
import { ProcessListingComponent } from './process-listing/process-listing.component';
import { ProcessDetailsComponent } from './process-details/process-details.component';
import { PluginActionComponent } from './plugin-action/plugin-action.component';
// Common
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UserListingComponent } from './user-listing/user-listing.component';
import { UserEntryComponent } from './user-entry/user-entry.component';
import { PropertyListingComponent } from './property-listing/property-listing.component';
import { PropertyEditorComponent } from './property-editor/property-editor.component';
// Media
import { MediaBrowserComponent } from './media-browser/media-browser.component';
import { MediaFolderEntryComponent } from './media-folder-entry/media-folder-entry.component';
import { MediaFileEntryComponent } from './media-file-entry/media-file-entry.component';
import { AdminGuard, AuthGuard, HardSessionGuard, MediaManageGuard, MediaViewerGuard, PluginExecuteGuard, PluginMediaExecuteGuard, PluginViewerGuard, PluginVolumeExecuteGuard, VolumeManageGuard, VolumeViewerGuard } from './auth.service';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { GroupEntryComponent } from './group-entry/group-entry.component';
import { GroupListingComponent } from './group-listing/group-listing.component';
import { ChapterEditorComponent } from './chapter-editor/chapter-editor.component';
import { ChapterEditorMassiveComponent } from './chapter-editor-massive/chapter-editor-massive.component';
import { SeriesDuplicateFinderComponent } from './series-duplicate-finder/series-duplicate-finder.component';
import { ChapterImageMergerComponent } from './chapter-image-merger/chapter-image-merger.component';
import { HardSessionEntryComponent } from './hard-session-entry/hard-session-entry.component';
import { HardSessionListingComponent } from './hard-session-listing/hard-session-listing.component';
import { defaultGuard } from './guards/default.guard';
import { MediaFolderTagListingComponent } from './media-folder-tag-listing/media-folder-tag-listing.component';
import { MediaFolderTagEntryComponent } from './media-folder-tag-entry/media-folder-tag-entry.component';
import { MediaKeyListingComponent } from './media-key-listing/media-key-listing.component';
import { MediaKeyEntryComponent } from './media-key-entry/media-key-entry.component';
import { DeviceKeyListingComponent } from './device-key-listing/device-key-listing.component';
import { DeviceKeyEntryComponent } from './device-key-entry/device-key-entry.component';


export const routes: Routes = [
    // Login is required
    { path: '', pathMatch: 'full', canActivate: [defaultGuard], component: DashboardComponent },
    // Media
    { path: 'a-media', component: MediaBrowserComponent, canActivate: [AuthGuard, MediaViewerGuard] },
    { path: 'a-media/by-date', component: MediaBrowserComponent, canActivate: [AuthGuard, MediaViewerGuard], data: { bydate: true } },
    { path: 'a-media/browse/:folder_id', component: MediaBrowserComponent, canActivate: [AuthGuard, MediaViewerGuard] },
    { path: 'a-media/new/folder', component: MediaFolderEntryComponent, canActivate: [AuthGuard, MediaManageGuard] },
    { path: 'a-media/new/subfolder/:parent_id', component: MediaFolderEntryComponent, canActivate: [AuthGuard, MediaManageGuard] },
    { path: 'a-media/edit/:folder_id', component: MediaFolderEntryComponent, canActivate: [AuthGuard, MediaManageGuard] },
    { path: 'a-media/edit/:folder_id/:file_id', component: MediaFileEntryComponent, canActivate: [AuthGuard, MediaManageGuard] },
    { path: 'a-media/folder/tag/list', component: MediaFolderTagListingComponent, canActivate: [AuthGuard, MediaManageGuard] },
    { path: 'a-media/folder/tag/new', component: MediaFolderTagEntryComponent, canActivate: [AuthGuard, MediaManageGuard] },
    { path: 'a-media/folder/tag/edit/:bit', component: MediaFolderTagEntryComponent, canActivate: [AuthGuard, MediaManageGuard] },
    { path: 'a-media/keys/:folder_id', component: MediaKeyListingComponent, canActivate: [AuthGuard, MediaManageGuard] },
    { path: 'a-media/key/:folder_id', component: MediaKeyEntryComponent, canActivate: [AuthGuard, MediaManageGuard] },
    { path: 'a-media/key/:folder_id/:id', component: MediaKeyEntryComponent, canActivate: [AuthGuard, MediaManageGuard] },

    // Books
    { path: 'a-volume', component: BookListingComponent, canActivate: [AuthGuard, VolumeViewerGuard] },
    { path: 'a-volume/book/:book_name', component: ChapterListingComponent, canActivate: [AuthGuard, VolumeViewerGuard] },
    { path: 'a-volume/book-details/:book_name', redirectTo: 'a-volume/edit-book/:book_name' },
    { path: 'a-volume/edit-book/:book_name', component: BookEntryComponent, canActivate: [AuthGuard, VolumeManageGuard] },
    { path: 'a-volume/images/:book_name/:chapter_name/:mode', component: ImageListingComponent, canActivate: [AuthGuard, VolumeViewerGuard] },
    { path: 'a-volume/images/:book_name/:chapter_name/:mode/:page', component: ImageListingComponent, canActivate: [AuthGuard, VolumeViewerGuard] },
    { path: 'a-volume/images-editor/:book_name/:chapter_name', component: ChapterEditorComponent, canActivate: [AuthGuard, VolumeManageGuard] },
    { path: 'a-volume/images-editor-massive/:book_name', component: ChapterEditorMassiveComponent, canActivate: [AuthGuard, VolumeManageGuard] },
    { path: 'a-volume/series-duplicate-finder/:book_name', component: SeriesDuplicateFinderComponent, canActivate: [AuthGuard, VolumeManageGuard] },
    { path: 'a-volume/chapter-image-merger/:book_name/:chapter_name', component: ChapterImageMergerComponent, canActivate: [AuthGuard, VolumeManageGuard] },
    { path: 'a-volume/add-book', component: BookEntryComponent, canActivate: [AuthGuard, VolumeManageGuard] },
    { path: 'a-volume/bookmarks', component: BookBookmarkListingComponent, canActivate: [AuthGuard, VolumeViewerGuard] },
    { path: 'a-volume/bookmarks/:book_id', component: BookBookmarkListingComponent, canActivate: [AuthGuard, VolumeViewerGuard] },
    { path: 'a-volume/keys/:book_id', component: BookKeyListingComponent, canActivate: [AuthGuard, VolumeManageGuard] },
    { path: 'a-volume/key/:book_id', component: BookKeyEntryComponent, canActivate: [AuthGuard, VolumeManageGuard] },
    { path: 'a-volume/key/:book_id/:id', component: BookKeyEntryComponent, canActivate: [AuthGuard, VolumeManageGuard] },

    // Plugins
    { path: 'a-plugin-action/:action_id', component: PluginActionComponent, canActivate: [AuthGuard, PluginExecuteGuard] },
    { path: 'a-task', component: ProcessListingComponent, canActivate: [AuthGuard, PluginViewerGuard] },
    { path: 'a-task/:task_id', component: ProcessDetailsComponent, canActivate: [AuthGuard, PluginViewerGuard] },
    { path: 'a-volume/plugin/action/:action_id/:book_id', component: PluginActionComponent, canActivate: [AuthGuard, PluginVolumeExecuteGuard] },
    { path: 'a-media/plugin/folder/:action_id/:folder_id', component: PluginActionComponent, canActivate: [AuthGuard, PluginMediaExecuteGuard] },
    { path: 'a-media/plugin/file/:action_id/:folder_id/:file_id', component: PluginActionComponent, canActivate: [AuthGuard, PluginMediaExecuteGuard] },
    { path: 'a-media/plugin/files/:action_id/:folder_id/:file_id', component: PluginActionComponent, canActivate: [AuthGuard, PluginMediaExecuteGuard] },

    // Common
    { path: 'a-dash', component: DashboardComponent, canActivate: [AuthGuard]},
    { path: 'a-login', component: LoginComponent },
    { path: 'a-hard-sessions/new', component: HardSessionEntryComponent , canActivate: [HardSessionGuard]},
    { path: 'a-hard-sessions/mine', component: HardSessionListingComponent, canActivate: [AuthGuard, HardSessionGuard] },

    // Admin Routes

    // User Management
    { path: 'a-users', component: UserListingComponent, canActivate: [AuthGuard, AdminGuard] },
    { path: 'a-hard-sessions/list', component: HardSessionListingComponent, canActivate: [AuthGuard, AdminGuard] },
    { path: 'a-new-user', component: UserEntryComponent, canActivate: [AuthGuard, AdminGuard] },
    { path: 'a-user/:user_id', component: UserEntryComponent, canActivate: [AuthGuard, AdminGuard] },
    { path: 'a-change-password', component: ChangePasswordComponent, canActivate: [AuthGuard, AdminGuard] },
    // Property Management
    { path: 'a-properties', component: PropertyListingComponent, canActivate: [AuthGuard, AdminGuard] },
    { path: 'a-property/:property_id', component: PropertyEditorComponent, canActivate: [AuthGuard, AdminGuard] },
    // Group Management
    { path: 'a-groups', component: GroupListingComponent, canActivate: [AuthGuard, AdminGuard] },
    { path: 'a-group/new', component: GroupEntryComponent, canActivate: [AuthGuard, AdminGuard] },
    { path: 'a-group/edit/:group_id', component: GroupEntryComponent, canActivate: [AuthGuard, AdminGuard] },
    // Device Key Management
    { path: 'a-device-keys', component: DeviceKeyListingComponent, canActivate: [AuthGuard, AdminGuard] },
    { path: 'a-device-key/new', component: DeviceKeyEntryComponent, canActivate: [AuthGuard, AdminGuard] },
    { path: '**', redirectTo: '' },
];
