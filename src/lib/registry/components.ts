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
  }
];
