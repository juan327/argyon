import base from '@primeuix/themes/aura/base';
import css from '@primeuix/themes/aura/css';
import autocomplete from '@primeuix/themes/aura/autocomplete';
import badge from '@primeuix/themes/aura/badge';
import button from '@primeuix/themes/aura/button';
import card from '@primeuix/themes/aura/card';
import checkbox from '@primeuix/themes/aura/checkbox';
import chip from '@primeuix/themes/aura/chip';
import confirmdialog from '@primeuix/themes/aura/confirmdialog';
import datatable from '@primeuix/themes/aura/datatable';
import datepicker from '@primeuix/themes/aura/datepicker';
import dialog from '@primeuix/themes/aura/dialog';
import divider from '@primeuix/themes/aura/divider';
import drawer from '@primeuix/themes/aura/drawer';
import fieldset from '@primeuix/themes/aura/fieldset';
import fileupload from '@primeuix/themes/aura/fileupload';
import iconfield from '@primeuix/themes/aura/iconfield';
import iftalabel from '@primeuix/themes/aura/iftalabel';
import inputgroup from '@primeuix/themes/aura/inputgroup';
import inputnumber from '@primeuix/themes/aura/inputnumber';
import inputotp from '@primeuix/themes/aura/inputotp';
import inputtext from '@primeuix/themes/aura/inputtext';
import menu from '@primeuix/themes/aura/menu';
import message from '@primeuix/themes/aura/message';
import paginator from '@primeuix/themes/aura/paginator';
import popover from '@primeuix/themes/aura/popover';
import progressbar from '@primeuix/themes/aura/progressbar';
import progressspinner from '@primeuix/themes/aura/progressspinner';
import radiobutton from '@primeuix/themes/aura/radiobutton';
import ripple from '@primeuix/themes/aura/ripple';
import select from '@primeuix/themes/aura/select';
import selectbutton from '@primeuix/themes/aura/selectbutton';
import splitbutton from '@primeuix/themes/aura/splitbutton';
import tabs from '@primeuix/themes/aura/tabs';
import tag from '@primeuix/themes/aura/tag';
import textarea from '@primeuix/themes/aura/textarea';
import tieredmenu from '@primeuix/themes/aura/tieredmenu';
import toast from '@primeuix/themes/aura/toast';
import togglebutton from '@primeuix/themes/aura/togglebutton';
import toggleswitch from '@primeuix/themes/aura/toggleswitch';
import tooltip from '@primeuix/themes/aura/tooltip';
import tree from '@primeuix/themes/aura/tree';
import treeselect from '@primeuix/themes/aura/treeselect';
import virtualscroller from '@primeuix/themes/aura/virtualscroller';

// Aura limited to the components the app uses (importing the whole preset adds ~100 kB to the
// initial bundle). When using a new PrimeNG component, add its tokens here (including those of
// the components it renders internally), otherwise it shows up unstyled.
export const AuraPreset = {
  ...base,
  components: {
    autocomplete,
    badge,
    button,
    card,
    checkbox,
    chip,
    confirmdialog,
    datatable,
    datepicker,
    dialog,
    divider,
    drawer,
    fieldset,
    fileupload,
    iconfield,
    iftalabel,
    inputgroup,
    inputnumber,
    inputotp,
    inputtext,
    menu,
    message,
    paginator,
    popover,
    progressbar,
    progressspinner,
    radiobutton,
    ripple,
    select,
    selectbutton,
    splitbutton,
    tabs,
    tag,
    textarea,
    tieredmenu,
    toast,
    togglebutton,
    toggleswitch,
    tooltip,
    tree,
    treeselect,
    virtualscroller,
  },
  css,
};
