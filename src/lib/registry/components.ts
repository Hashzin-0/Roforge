import type { RobloxComponent } from "./types";

const uiBase = "https://create.roblox.com/docs/reference/engine/classes/";

export const components: RobloxComponent[] = [
  {
    className: "ScreenGui",
    category: "container",
    description: "Contêiner raiz de uma interface exibida na tela do jogador.",
    parentClasses: ["PlayerGui"],
    properties: [
      { name: "Enabled", type: "boolean", description: "Ativa ou desativa a interface.", defaultValue: true },
      { name: "ResetOnSpawn", type: "boolean", description: "Define se a interface é reiniciada no respawn.", defaultValue: true },
      { name: "IgnoreGuiInset", type: "boolean", description: "Ignora o espaço reservado à interface superior.", defaultValue: false }
    ],
    events: [],
    sourceUrl: uiBase + "ScreenGui"
  },
  {
    className: "Frame",
    inherits: ["GuiObject"],
    category: "container",
    description: "Contêiner retangular para agrupar elementos de interface.",
    parentClasses: ["GuiObject"],
    properties: [
      { name: "Size", type: "UDim2", description: "Dimensões relativas e em pixels." },
      { name: "Position", type: "UDim2", description: "Posição relativa e em pixels." },
      { name: "AnchorPoint", type: "Vector2", description: "Ponto de ancoragem." },
      { name: "BackgroundColor3", type: "Color3", description: "Cor de fundo." },
      { name: "BackgroundTransparency", type: "number", description: "Transparência do fundo.", defaultValue: 0 },
      { name: "Visible", type: "boolean", description: "Controla a visibilidade.", defaultValue: true }
    ],
    events: [],
    sourceUrl: uiBase + "Frame"
  },
  {
    className: "TextLabel",
    inherits: ["GuiObject", "GuiText"],
    category: "text",
    description: "Exibe texto sem interação direta.",
    parentClasses: ["GuiObject"],
    properties: [
      { name: "Text", type: "string", description: "Conteúdo textual." },
      { name: "TextColor3", type: "Color3", description: "Cor do texto." },
      { name: "TextSize", type: "number", description: "Tamanho da fonte." },
      { name: "TextScaled", type: "boolean", description: "Ajusta o texto ao espaço disponível.", defaultValue: false }
    ],
    events: [],
    sourceUrl: uiBase + "TextLabel"
  },
  {
    className: "TextButton",
    inherits: ["GuiObject", "GuiButton", "GuiText"],
    category: "text",
    description: "Botão com conteúdo textual e eventos de interação.",
    parentClasses: ["GuiObject"],
    properties: [
      { name: "Text", type: "string", description: "Rótulo do botão." },
      { name: "TextColor3", type: "Color3", description: "Cor do texto." },
      { name: "TextSize", type: "number", description: "Tamanho da fonte." },
      { name: "AutoButtonColor", type: "boolean", description: "Ativa feedback automático de cor.", defaultValue: true }
    ],
    events: ["Activated", "MouseButton1Click"],
    sourceUrl: uiBase + "TextButton"
  },
  {
    className: "ImageLabel",
    inherits: ["GuiObject", "GuiImage"],
    category: "image",
    description: "Exibe uma imagem dentro da interface.",
    parentClasses: ["GuiObject"],
    properties: [
      { name: "Image", type: "string", description: "Asset URI da imagem." },
      { name: "ImageColor3", type: "Color3", description: "Cor aplicada à imagem." },
      { name: "ScaleType", type: "Enum.ScaleType", description: "Modo de dimensionamento." }
    ],
    events: [],
    sourceUrl: uiBase + "ImageLabel"
  },
  {
    className: "ImageButton",
    inherits: ["GuiObject", "GuiButton", "GuiImage"],
    category: "image",
    description: "Imagem interativa com eventos de botão.",
    parentClasses: ["GuiObject"],
    properties: [
      { name: "Image", type: "string", description: "Asset URI da imagem." },
      { name: "ImageColor3", type: "Color3", description: "Cor aplicada à imagem." },
      { name: "ScaleType", type: "Enum.ScaleType", description: "Modo de dimensionamento." }
    ],
    events: ["Activated", "MouseButton1Click"],
    sourceUrl: uiBase + "ImageButton"
  },
  {
    className: "ScrollingFrame",
    inherits: ["GuiObject"],
    category: "container",
    description: "Contêiner com rolagem para conteúdo extenso.",
    parentClasses: ["GuiObject"],
    properties: [
      { name: "CanvasSize", type: "UDim2", description: "Área total rolável." },
      { name: "AutomaticCanvasSize", type: "Enum.AutomaticSize", description: "Dimensionamento automático do canvas." },
      { name: "ScrollBarThickness", type: "number", description: "Espessura da barra de rolagem." }
    ],
    events: [],
    sourceUrl: uiBase + "ScrollingFrame"
  },
  {
    className: "UIListLayout",
    inherits: ["UIGridStyleLayout"],
    category: "layout",
    description: "Organiza elementos filhos em uma lista horizontal ou vertical.",
    parentClasses: ["GuiObject"],
    properties: [
      { name: "FillDirection", type: "Enum.FillDirection", description: "Direção de preenchimento." },
      { name: "Padding", type: "UDim", description: "Espaçamento entre elementos." },
      { name: "HorizontalAlignment", type: "Enum.HorizontalAlignment", description: "Alinhamento horizontal." },
      { name: "VerticalAlignment", type: "Enum.VerticalAlignment", description: "Alinhamento vertical." }
    ],
    events: [],
    sourceUrl: uiBase + "UIListLayout"
  },
  {
    className: "UICorner",
    category: "modifier",
    description: "Aplica arredondamento aos cantos de um GuiObject.",
    parentClasses: ["GuiObject"],
    properties: [{ name: "CornerRadius", type: "UDim", description: "Raio dos cantos." }],
    events: [],
    sourceUrl: uiBase + "UICorner"
  },
  {
    className: "UIStroke",
    category: "modifier",
    description: "Aplica contorno a um GuiObject.",
    parentClasses: ["GuiObject"],
    properties: [
      { name: "Color", type: "Color3", description: "Cor do contorno." },
      { name: "Thickness", type: "number", description: "Espessura do contorno." },
      { name: "Transparency", type: "number", description: "Transparência do contorno." }
    ],
    events: [],
    sourceUrl: uiBase + "UIStroke"
  },

  {
    className: "CanvasGroup",
    inherits: ["GuiObject"],
    category: "container",
    description: "Agrupa descendentes em uma textura achatada com tint e transparência de grupo.",
    parentClasses: ["GuiObject"],
    properties: [
      { name: "GroupColor3", type: "Color3", description: "Colorização aplicada ao grupo." },
      { name: "GroupTransparency", type: "number", description: "Transparência aplicada ao grupo.", defaultValue: 0 }
    ],
    events: [],
    sourceUrl: uiBase + "CanvasGroup"
  },
  {
    className: "UIGridLayout",
    inherits: ["UIGridStyleLayout"],
    category: "layout",
    description: "Organiza irmãos em células uniformes de grade.",
    parentClasses: ["GuiObject"],
    properties: [
      { name: "CellPadding", type: "UDim2", description: "Espaçamento entre células." },
      { name: "CellSize", type: "UDim2", description: "Dimensão das células." },
      { name: "FillDirectionMaxCells", type: "number", description: "Máximo de células por linha ou coluna." },
      { name: "StartCorner", type: "Enum.StartCorner", description: "Canto inicial da grade." }
    ],
    events: [],
    sourceUrl: uiBase + "UIGridLayout"
  },
  {
    className: "UIPageLayout",
    inherits: ["UIGridStyleLayout"],
    category: "layout",
    description: "Organiza irmãos como páginas navegáveis por script ou input.",
    parentClasses: ["GuiObject"],
    properties: [
      { name: "Animated", type: "boolean", description: "Anima transições entre páginas.", defaultValue: true },
      { name: "Circular", type: "boolean", description: "Permite navegação circular.", defaultValue: false },
      { name: "EasingDirection", type: "Enum.EasingDirection", description: "Direção da curva de animação." },
      { name: "EasingStyle", type: "Enum.EasingStyle", description: "Curva de animação." },
      { name: "GamepadInputEnabled", type: "boolean", description: "Habilita navegação por gamepad.", defaultValue: true },
      { name: "Padding", type: "UDim", description: "Espaçamento entre páginas." },
      { name: "ScrollWheelInputEnabled", type: "boolean", description: "Habilita navegação pela roda do mouse.", defaultValue: true },
      { name: "TouchInputEnabled", type: "boolean", description: "Habilita navegação por toque.", defaultValue: true },
      { name: "TweenTime", type: "number", description: "Duração da transição em segundos.", defaultValue: 1 }
    ],
    events: ["PageEnter", "PageLeave", "Stopped"],
    sourceUrl: uiBase + "UIPageLayout"
  },
  {
    className: "UIShadow",
    category: "modifier",
    description: "Renderiza sombra nativa de forma ou texto no GuiObject pai.",
    parentClasses: ["GuiObject"],
    properties: [
      { name: "BlurRadius", type: "UDim", description: "Raio de desfoque relativo ao menor eixo." },
      { name: "Color", type: "Color3", description: "Cor da sombra." },
      { name: "Enabled", type: "boolean", description: "Ativa a sombra.", defaultValue: true },
      { name: "Inset", type: "boolean", description: "Renderiza a sombra dentro do pai.", defaultValue: false },
      { name: "Mode", type: "Enum.ApplyShadowMode", description: "Define sombra de forma ou texto." },
      { name: "Offset", type: "UDim2", description: "Deslocamento relativo ao pai." },
      { name: "ShowBehindParent", type: "boolean", description: "Controla a máscara da sombra atrás do pai.", defaultValue: true },
      { name: "Spread", type: "UDim2", description: "Expansão relativa da sombra." },
      { name: "Transparency", type: "number", description: "Transparência da sombra." },
      { name: "ZIndex", type: "number", description: "Ordem entre sombras irmãs.", defaultValue: -1 }
    ],
    events: [],
    sourceUrl: uiBase + "UIShadow"
  },
  {
    className: "UIGradient",
    category: "modifier",
    description: "Aplica gradiente de cor e transparência ao GuiObject pai.",
    parentClasses: ["GuiObject"],
    properties: [
      { name: "Color", type: "ColorSequence", description: "Sequência de cores do gradiente." },
      { name: "Enabled", type: "boolean", description: "Ativa o gradiente.", defaultValue: true },
      { name: "Offset", type: "Vector2", description: "Deslocamento do gradiente." },
      { name: "Rotation", type: "number", description: "Rotação em graus." },
      { name: "Transparency", type: "NumberSequence", description: "Sequência de transparência." }
    ],
    events: [],
    sourceUrl: uiBase + "UIGradient"
  },
  {
    className: "UIPadding",
    category: "modifier",
    description: "Define o espaçamento interno dos descendentes do GuiObject pai.",
    parentClasses: ["GuiObject"],
    properties: [
      { name: "PaddingBottom", type: "UDim", description: "Espaçamento inferior." },
      { name: "PaddingLeft", type: "UDim", description: "Espaçamento esquerdo." },
      { name: "PaddingRight", type: "UDim", description: "Espaçamento direito." },
      { name: "PaddingTop", type: "UDim", description: "Espaçamento superior." }
    ],
    events: [],
    sourceUrl: uiBase + "UIPadding"
  },
  {
    className: "UIAspectRatioConstraint",
    category: "modifier",
    description: "Mantém uma proporção entre largura e altura do GuiObject pai.",
    parentClasses: ["GuiObject"],
    properties: [
      { name: "AspectRatio", type: "number", description: "Relação entre largura e altura.", defaultValue: 1 },
      { name: "AspectType", type: "Enum.AspectType", description: "Eixo usado para determinar a dimensão." },
      { name: "DominantAxis", type: "Enum.DominantAxis", description: "Eixo dominante da restrição." }
    ],
    events: [],
    sourceUrl: uiBase + "UIAspectRatioConstraint"
  },
  {
    className: "UISizeConstraint",
    category: "modifier",
    description: "Limita as dimensões mínima e máxima do GuiObject pai.",
    parentClasses: ["GuiObject"],
    properties: [
      { name: "MinSize", type: "Vector2", description: "Dimensão mínima." },
      { name: "MaxSize", type: "Vector2", description: "Dimensão máxima." }
    ],
    events: [],
    sourceUrl: uiBase + "UISizeConstraint"
  },
  {
    className: "UITextSizeConstraint",
    category: "modifier",
    description: "Limita o tamanho mínimo e máximo de texto do objeto pai.",
    parentClasses: ["GuiObject"],
    properties: [
      { name: "MinTextSize", type: "number", description: "Tamanho mínimo do texto." },
      { name: "MaxTextSize", type: "number", description: "Tamanho máximo do texto." }
    ],
    events: [],
    sourceUrl: uiBase + "UITextSizeConstraint"
  },
  {
    className: "UIScale",
    category: "modifier",
    description: "Multiplica o tamanho visual do GuiObject pai.",
    parentClasses: ["GuiObject"],
    properties: [
      { name: "Scale", type: "number", description: "Fator de escala.", defaultValue: 1 }
    ],
    events: [],
    sourceUrl: uiBase + "UIScale"
  },
];


/**
 * Writable properties inherited by the concrete classes in this registry.
 * These definitions intentionally cover only properties whose values are
 * represented by the current Roforge document schema.
 */
const inheritedPropertyGroups: Record<string, RobloxComponent["properties"]> = {
  UIGridStyleLayout: [
    { name: "FillDirection", type: "Enum.FillDirection", description: "Direção de preenchimento." },
    { name: "HorizontalAlignment", type: "Enum.HorizontalAlignment", description: "Alinhamento horizontal." },
    { name: "SortOrder", type: "Enum.SortOrder", description: "Critério de ordenação dos irmãos." },
    { name: "VerticalAlignment", type: "Enum.VerticalAlignment", description: "Alinhamento vertical." }
  ],
  GuiObject: [
    { name: "Active", type: "boolean", description: "Define se o objeto captura entrada do usuário." },
    { name: "AnchorPoint", type: "Vector2", description: "Origem relativa usada para posicionar e dimensionar o objeto." },
    { name: "AutomaticSize", type: "Enum.AutomaticSize", description: "Controla o dimensionamento automático pelo conteúdo." },
    { name: "BackgroundColor3", type: "Color3", description: "Cor de fundo do objeto." },
    { name: "BackgroundTransparency", type: "number", description: "Transparência do fundo, de 0 a 1." },
    { name: "BorderColor3", type: "Color3", description: "Cor da borda." },
    { name: "BorderMode", type: "Enum.BorderMode", description: "Modo de desenho da borda." },
    { name: "BorderSizePixel", type: "number", description: "Espessura da borda em pixels." },
    { name: "ClipsDescendants", type: "boolean", description: "Recorta descendentes que ultrapassam os limites do objeto." },
    { name: "Interactable", type: "boolean", description: "Permite ou bloqueia interação com o objeto." },
    { name: "LayoutOrder", type: "number", description: "Ordem usada por layouts que classificam por LayoutOrder." },
    { name: "Position", type: "UDim2", description: "Posição relativa e em pixels." },
    { name: "Rotation", type: "number", description: "Rotação em graus." },
    { name: "Selectable", type: "boolean", description: "Permite seleção por navegação de interface." },
    { name: "SelectionOrder", type: "number", description: "Ordem de navegação por seleção." },
    { name: "Size", type: "UDim2", description: "Dimensões relativas e em pixels." },
    { name: "SizeConstraint", type: "Enum.SizeConstraint", description: "Eixo usado para aplicar restrições de tamanho." },
    { name: "Visible", type: "boolean", description: "Controla a visibilidade do objeto e de seus descendentes." },
    { name: "ZIndex", type: "number", description: "Ordem de desenho do objeto." }
  ],
  GuiButton: [
    { name: "AutoButtonColor", type: "boolean", description: "Ativa a alteração automática de cor ao interagir." },
    { name: "Modal", type: "boolean", description: "Controla o bloqueio do cursor enquanto o botão está visível." },
    { name: "Selected", type: "boolean", description: "Indica se o botão está no estado selecionado." },
    { name: "Style", type: "Enum.ButtonStyle", description: "Estilo visual predefinido do botão." }
  ],
  GuiText: [
    { name: "Font", type: "Enum.Font", description: "Fonte usada para renderizar o texto." },
    { name: "LineHeight", type: "number", description: "Espaçamento entre linhas como múltiplo da altura da fonte." },
    { name: "MaxVisibleGraphemes", type: "number", description: "Limita a quantidade de grafemas visíveis." },
    { name: "RichText", type: "boolean", description: "Interpreta marcação RichText no conteúdo." },
    { name: "Text", type: "string", description: "Conteúdo textual exibido." },
    { name: "TextColor3", type: "Color3", description: "Cor do texto." },
    { name: "TextDirection", type: "Enum.TextDirection", description: "Direção de renderização do texto." },
    { name: "TextScaled", type: "boolean", description: "Ajusta o tamanho do texto ao espaço disponível." },
    { name: "TextSize", type: "number", description: "Altura do texto em pixels." },
    { name: "TextStrokeColor3", type: "Color3", description: "Cor do contorno do texto." },
    { name: "TextStrokeTransparency", type: "number", description: "Transparência do contorno do texto." },
    { name: "TextTransparency", type: "number", description: "Transparência do texto." },
    { name: "TextTruncate", type: "Enum.TextTruncate", description: "Comportamento de truncamento do texto." },
    { name: "TextWrapped", type: "boolean", description: "Permite quebra automática de linha." },
    { name: "TextXAlignment", type: "Enum.TextXAlignment", description: "Alinhamento horizontal do texto." },
    { name: "TextYAlignment", type: "Enum.TextYAlignment", description: "Alinhamento vertical do texto." }
  ],
  GuiImage: [
    { name: "Image", type: "string", description: "Identificador do asset de imagem Roblox." },
    { name: "ImageColor3", type: "Color3", description: "Colorização aplicada à imagem." },
    { name: "ImageRectOffset", type: "Vector2", description: "Deslocamento da região exibida de uma spritesheet." },
    { name: "ImageRectSize", type: "Vector2", description: "Dimensão da região exibida de uma spritesheet." },
    { name: "ImageTransparency", type: "number", description: "Transparência da imagem." },
    { name: "ResampleMode", type: "Enum.ResamplerMode", description: "Modo de reamostragem da imagem." },
    { name: "ScaleType", type: "Enum.ScaleType", description: "Modo de ajuste da imagem ao retângulo." },
    { name: "TileSize", type: "UDim2", description: "Dimensão dos ladrilhos quando ScaleType usa Tile." }
  ]
};

export function getComponentProperties(className: string): RobloxComponent["properties"] {
  const component = components.find((item) => item.className === className);
  if (!component) return [];

  const merged = new Map<string, RobloxComponent["properties"][number]>();
  for (const groupName of component.inherits ?? []) {
    for (const property of inheritedPropertyGroups[groupName] ?? []) {
      merged.set(property.name, property);
    }
  }
  for (const property of component.properties) {
    merged.set(property.name, property);
  }
  return [...merged.values()];
}
