// A vitrine do site roda numa página separada. Não lê nem altera o Workspace da pessoa.
export const showcase = document.documentElement.hasAttribute('data-workspace-demo');

function storage(name: 'sessionStorage' | 'localStorage') {
  if (!showcase) {
    // O acesso a window.*Storage pode falhar em navegadores com armazenamento desativado.
    return {
      getItem: (key: string) => window[name].getItem(key),
      setItem: (key: string, value: string) => window[name].setItem(key, value),
      removeItem: (key: string) => window[name].removeItem(key),
    };
  }
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      values.set(key, value);
    },
    removeItem: (key: string) => {
      values.delete(key);
    },
  };
}

export const session = storage('sessionStorage');
export const local = storage('localStorage');
