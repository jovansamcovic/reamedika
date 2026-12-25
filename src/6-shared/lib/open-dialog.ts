/**
 * Otvara <dialog> i stavlja fokus na njega, a ne na prvo dugme: Safari bi inače i na dodir
 * iscrtao okvir oko dugmeta „Zatvori“. Tasterom Tab se i dalje stiže do dugmeta, sa okvirom.
 * Dijalogu treba tabIndex={-1}.
 */
export function openDialog(dialog: HTMLDialogElement | null) {
  dialog?.showModal();
  dialog?.focus();
}
