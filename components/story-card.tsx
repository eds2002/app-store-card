import { MaterialCommunityIcons } from "@expo/vector-icons";
import type { ComponentProps } from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import type { StoryRecord } from "@/lib/story-data";

type StoryCardProps = {
	borderRadius?: number;
	story: StoryRecord;
};

type IconName = ComponentProps<typeof MaterialCommunityIcons>["name"];
type ShelfIconSpec = {
	backgroundColor: string;
	icon?: IconName;
	iconColor?: string;
	label?: string;
	labelColor?: string;
};

type VariantRendererProps = {
	cardHeight: number;
	s: (value: number) => number;
	story: StoryRecord;
};

const baseCardWidth = 376;
const baseCardHeight = 544;

function StoryShelf({
	backgroundColor,
	icons,
	s,
}: {
	backgroundColor: string;
	icons: ShelfIconSpec[];
	s: (value: number) => number;
}) {
	const iconSize = s(50);

	return (
		<View
			style={[
				styles.iconShelf,
				{
					height: s(94),
					paddingHorizontal: s(18),
					paddingTop: s(12),
					paddingBottom: s(14),
					backgroundColor,
				},
			]}
		>
			<View style={[styles.iconShelfRow, { gap: s(14) }]}>
				{icons.map((icon, index) => (
					<View
						key={`${icon.label ?? icon.icon ?? "icon"}-${index.toString()}`}
						style={[
							styles.shelfIcon,
							{
								width: iconSize,
								height: iconSize,
								borderRadius: iconSize * 0.28,
								backgroundColor: icon.backgroundColor,
							},
						]}
					>
						{icon.label ? (
							<Text
								style={[
									styles.shelfLabel,
									{
										color: icon.labelColor ?? "#111111",
										fontSize: iconSize * 0.56,
									},
								]}
							>
								{icon.label}
							</Text>
						) : (
							<MaterialCommunityIcons
								name={icon.icon ?? "square"}
								size={iconSize * 0.46}
								color={icon.iconColor ?? "#111111"}
							/>
						)}
					</View>
				))}
			</View>
		</View>
	);
}

function renderBottomCopy({
	story,
	s,
	titleColor = "#FFFFFF",
	subtitleColor = "rgba(255, 255, 255, 0.94)",
}: {
	story: StoryRecord;
	s: (value: number) => number;
	titleColor?: string;
	subtitleColor?: string;
}) {
	const titleSize = s(28);
	const subtitleSize = s(13.5);

	return (
		<View
			style={[
				styles.copyBlock,
				{
					left: s(24),
					right: s(24),
					bottom: s(118),
				},
			]}
		>
			<Text
				style={[
					styles.eyebrow,
					{
						fontSize: s(12),
						letterSpacing: s(1.1),
						color: titleColor,
					},
				]}
			>
				{story.eyebrow}
			</Text>
			<Text
				style={[
					styles.title,
					{
						marginTop: s(10),
						fontSize: titleSize,
						lineHeight: titleSize * 1.14,
						letterSpacing: -s(0.8),
						color: titleColor,
					},
				]}
			>
				{story.title}
			</Text>
			<Text
				style={[
					styles.subtitle,
					{
						marginTop: s(14),
						fontSize: subtitleSize,
						lineHeight: subtitleSize * 1.28,
						color: subtitleColor,
					},
				]}
			>
				{story.subtitle}
			</Text>
		</View>
	);
}

function renderJournalVariant({ cardHeight, s, story }: VariantRendererProps) {
	return (
		<>
			<View style={[styles.fill, { backgroundColor: "#13212D" }]} />
			<View
				style={[
					styles.linearTop,
					{
						height: s(162),
						backgroundColor: "rgba(255, 255, 255, 0.24)",
					},
				]}
			/>
			<View
				style={[
					styles.linearBottom,
					{
						height: s(260),
						backgroundColor: "rgba(6, 12, 18, 0.44)",
					},
				]}
			/>
			<View
				style={[
					styles.radialGlow,
					{
						width: s(260),
						height: s(260),
						right: -s(72),
						top: -s(28),
						borderRadius: s(130),
						backgroundColor: "rgba(255, 255, 255, 0.08)",
					},
				]}
			/>

			<View
				style={[
					styles.paperCard,
					{
						left: s(88),
						top: s(178),
						width: s(144),
						height: s(188),
						borderRadius: s(28),
						backgroundColor: "#EAE7DD",
						transform: [{ rotate: "-12deg" }],
					},
				]}
			>
				<View
					style={[
						styles.paperDot,
						{
							top: s(22),
							left: s(20),
							width: s(8),
							height: s(8),
							borderRadius: s(999),
						},
					]}
				/>
				<View
					style={[
						styles.paperDot,
						{
							top: s(22),
							left: s(40),
							width: s(8),
							height: s(8),
							borderRadius: s(999),
						},
					]}
				/>
				<View
					style={[
						styles.paperLine,
						{
							top: s(62),
							left: s(20),
							width: s(88),
						},
					]}
				/>
				<View
					style={[
						styles.paperLine,
						{
							top: s(84),
							left: s(20),
							width: s(96),
						},
					]}
				/>
				<View
					style={[
						styles.paperLine,
						{
							top: s(106),
							left: s(20),
							width: s(74),
						},
					]}
				/>
			</View>
			<View
				style={[
					styles.paperCard,
					{
						left: s(186),
						top: s(160),
						width: s(132),
						height: s(176),
						borderRadius: s(28),
						backgroundColor: "#F2F4F3",
						transform: [{ rotate: "10deg" }],
					},
				]}
			>
				<View
					style={[
						styles.paperBlock,
						{
							top: s(26),
							left: s(18),
							width: s(54),
							height: s(54),
							borderRadius: s(16),
							backgroundColor: "#A3C2D7",
						},
					]}
				/>
				<View
					style={[
						styles.paperLine,
						{
							top: s(98),
							left: s(18),
							width: s(82),
						},
					]}
				/>
				<View
					style={[
						styles.paperLine,
						{
							top: s(120),
							left: s(18),
							width: s(72),
						},
					]}
				/>
			</View>
			<View
				style={[
					styles.pen,
					{
						left: s(216),
						top: s(314),
						width: s(112),
						height: s(16),
						borderRadius: s(8),
						transform: [{ rotate: "34deg" }],
					},
				]}
			/>
			<View
				style={[
					styles.penTip,
					{
						left: s(308),
						top: s(304),
						width: s(20),
						height: s(20),
						borderRadius: s(6),
						transform: [{ rotate: "34deg" }],
					},
				]}
			/>
			<MaterialCommunityIcons
				name="star-four-points-outline"
				size={s(28)}
				color="#E9F2FF"
				style={[styles.floatingIcon, { left: s(56), top: s(238) }]}
			/>
			<MaterialCommunityIcons
				name="moon-waning-crescent"
				size={s(34)}
				color="#B7CBD9"
				style={[styles.floatingIcon, { right: s(52), top: s(244) }]}
			/>

			<View
				style={[
					styles.copyBlock,
					{
						left: s(24),
						right: s(24),
						top: s(30),
					},
				]}
			>
				<Text
					style={[
						styles.eyebrow,
						{
							fontSize: s(12),
							letterSpacing: s(1.2),
							color: "rgba(235, 241, 245, 0.78)",
						},
					]}
				>
					{story.eyebrow}
				</Text>
				<Text
					style={[
						styles.title,
						{
							marginTop: s(12),
							fontSize: s(34),
							lineHeight: s(38),
							letterSpacing: -s(1.1),
							color: "#FFFFFF",
						},
					]}
				>
					{story.title}
				</Text>
				<Text
					style={[
						styles.subtitle,
						{
							marginTop: s(14),
							fontSize: s(15.5),
							lineHeight: s(21),
							color: "rgba(220, 230, 238, 0.8)",
						},
					]}
				>
					{story.subtitle}
				</Text>
			</View>

			<View
				style={[
					styles.quotePlate,
					{
						left: s(24),
						right: s(24),
						bottom: s(28),
						height: s(82),
						borderRadius: s(22),
					},
				]}
			>
				<MaterialCommunityIcons
					name="format-quote-open"
					size={s(22)}
					color="rgba(255, 255, 255, 0.88)"
				/>
				<View style={{ gap: s(8) }}>
					<View
						style={[
							styles.quoteLine,
							{ width: s(128), height: s(8), borderRadius: s(999) },
						]}
					/>
					<View
						style={[
							styles.quoteLine,
							{ width: s(94), height: s(8), borderRadius: s(999) },
						]}
					/>
				</View>
			</View>

			<View
				style={[
					styles.bottomEdgeFade,
					{
						top: cardHeight - s(120),
						height: s(120),
						backgroundColor: "rgba(10, 18, 28, 0.12)",
					},
				]}
			/>
		</>
	);
}

function renderStemVariant({ s, story }: VariantRendererProps) {
	return (
		<>
			<View style={[styles.fill, { backgroundColor: "#C7C5B9" }]} />
			<View
				style={[
					styles.linearTop,
					{
						height: s(156),
						backgroundColor: "rgba(255, 255, 255, 0.22)",
					},
				]}
			/>
			<View
				style={[
					styles.linearBottom,
					{
						height: s(230),
						backgroundColor: "rgba(181, 178, 162, 0.5)",
					},
				]}
			/>
			<View
				style={[
					styles.ellipseShadow,
					{
						width: s(170),
						height: s(46),
						left: s(116),
						top: s(342),
						borderRadius: s(24),
					},
				]}
			/>
			<View
				style={[
					styles.bookBase,
					{
						width: s(170),
						height: s(50),
						left: s(122),
						top: s(332),
						borderRadius: s(18),
						transform: [{ rotate: "13deg" }],
					},
				]}
			/>
			<View
				style={[
					styles.bookPage,
					{
						width: s(84),
						height: s(44),
						left: s(132),
						top: s(337),
						borderRadius: s(16),
						transform: [{ rotate: "11deg" }],
					},
				]}
			/>
			<View
				style={[
					styles.bookPage,
					{
						width: s(84),
						height: s(44),
						left: s(202),
						top: s(344),
						borderRadius: s(16),
						transform: [{ rotate: "16deg" }],
					},
				]}
			/>
			<View
				style={[
					styles.greenBlob,
					{
						width: s(176),
						height: s(212),
						left: s(156),
						top: s(118),
						borderRadius: s(88),
						transform: [{ rotate: "-10deg" }],
					},
				]}
			/>
			<View
				style={[
					styles.body,
					{
						width: s(146),
						height: s(188),
						left: s(110),
						top: s(176),
						borderRadius: s(74),
						transform: [{ rotate: "-9deg" }],
					},
				]}
			/>
			<View
				style={[
					styles.head,
					{
						width: s(106),
						height: s(102),
						left: s(122),
						top: s(146),
						borderRadius: s(52),
					},
				]}
			/>
			<View
				style={[
					styles.face,
					{
						width: s(86),
						height: s(92),
						left: s(176),
						top: s(168),
						borderRadius: s(44),
						transform: [{ rotate: "9deg" }],
					},
				]}
			/>
			<View
				style={[
					styles.glassesRing,
					{
						width: s(22),
						height: s(22),
						left: s(196),
						top: s(196),
						borderRadius: s(11),
						borderWidth: s(2),
					},
				]}
			/>
			<View
				style={[
					styles.glassesRing,
					{
						width: s(22),
						height: s(22),
						left: s(222),
						top: s(200),
						borderRadius: s(11),
						borderWidth: s(2),
					},
				]}
			/>
			<View
				style={[
					styles.glassesBridge,
					{
						width: s(14),
						height: s(2),
						left: s(214),
						top: s(208),
					},
				]}
			/>
			<View style={[styles.braid, { left: s(134), top: s(244), gap: s(2) }]}>
				<View
					style={[
						styles.braidTie,
						{ width: s(14), height: s(10), borderRadius: s(5) },
					]}
				/>
				<View
					style={[
						styles.braidBead,
						{ width: s(16), height: s(18), borderRadius: s(8) },
					]}
				/>
				<View
					style={[
						styles.braidBead,
						{ width: s(16), height: s(18), borderRadius: s(8) },
					]}
				/>
				<View
					style={[
						styles.braidBead,
						{ width: s(16), height: s(18), borderRadius: s(8) },
					]}
				/>
			</View>
			<View style={[styles.braid, { left: s(163), top: s(255), gap: s(2) }]}>
				<View
					style={[
						styles.braidTie,
						{ width: s(14), height: s(10), borderRadius: s(5) },
					]}
				/>
				<View
					style={[
						styles.braidBead,
						{ width: s(16), height: s(18), borderRadius: s(8) },
					]}
				/>
				<View
					style={[
						styles.braidBead,
						{ width: s(16), height: s(18), borderRadius: s(8) },
					]}
				/>
				<View
					style={[
						styles.braidBead,
						{ width: s(16), height: s(18), borderRadius: s(8) },
					]}
				/>
			</View>
			<View
				style={[
					styles.hand,
					{
						width: s(68),
						height: s(42),
						left: s(236),
						top: s(318),
						borderRadius: s(22),
						transform: [{ rotate: "18deg" }],
					},
				]}
			/>

			<MaterialCommunityIcons
				name="toy-brick"
				size={s(68)}
				color="#25AE3D"
				style={[
					styles.floatingIcon,
					{
						left: s(64),
						top: s(96),
						transform: [{ rotate: "-8deg" }],
					},
				]}
			/>
			<MaterialCommunityIcons
				name="format-quote-open"
				size={s(52)}
				color="#278AE0"
				style={[
					styles.floatingIcon,
					{
						left: s(188),
						top: s(56),
						transform: [{ rotate: "4deg" }],
					},
				]}
			/>
			<MaterialCommunityIcons
				name="flask-outline"
				size={s(72)}
				color="#E03D35"
				style={[
					styles.floatingIcon,
					{
						left: s(246),
						top: s(98),
						transform: [{ rotate: "18deg" }],
					},
				]}
			/>
			<MaterialCommunityIcons
				name="flashlight"
				size={s(70)}
				color="#F8F8F4"
				style={[
					styles.floatingIcon,
					{
						left: s(40),
						top: s(248),
						transform: [{ rotate: "22deg" }],
					},
				]}
			/>
			<MaterialCommunityIcons
				name="code-brackets"
				size={s(70)}
				color="#F0DA2B"
				style={[
					styles.floatingIcon,
					{
						left: s(130),
						top: s(298),
						transform: [{ rotate: "11deg" }],
					},
				]}
			/>
			<MaterialCommunityIcons
				name="microscope"
				size={s(88)}
				color="#8A877A"
				style={[
					styles.floatingIcon,
					{
						left: s(246),
						top: s(220),
						transform: [{ rotate: "8deg" }],
					},
				]}
			/>

			{renderBottomCopy({ story, s })}
			<StoryShelf
				backgroundColor="rgba(173, 170, 155, 0.72)"
				icons={[
					{ backgroundColor: "#44CBD5", icon: "sprout", iconColor: "#7A4B18" },
					{ backgroundColor: "#F3D55F", icon: "cube-outline", iconColor: "#7A4F00" },
					{ backgroundColor: "#6A55CB", icon: "star-outline", iconColor: "#FFD9F7" },
					{ backgroundColor: "#0B0B0D", label: "H", labelColor: "#F8BE4D" },
					{ backgroundColor: "#E5D18E", icon: "flask-outline", iconColor: "#389DD0" },
				]}
				s={s}
			/>
		</>
	);
}

function renderGardenVariant({ s, story }: VariantRendererProps) {
	return (
		<>
			<View style={[styles.fill, { backgroundColor: "#D3D0C4" }]} />
			<View
				style={[
					styles.linearTop,
					{
						height: s(148),
						backgroundColor: "rgba(255, 255, 255, 0.22)",
					},
				]}
			/>
			<View
				style={[
					styles.linearBottom,
					{
						height: s(224),
						backgroundColor: "rgba(125, 139, 106, 0.28)",
					},
				]}
			/>
			<View
				style={[
					styles.greenBlob,
					{
						width: s(210),
						height: s(238),
						left: s(110),
						top: s(114),
						borderRadius: s(100),
						backgroundColor: "#93AE74",
					},
				]}
			/>
			<View
				style={[
					styles.radialGlow,
					{
						width: s(220),
						height: s(220),
						left: s(48),
						top: s(96),
						borderRadius: s(110),
						backgroundColor: "rgba(255, 255, 255, 0.08)",
					},
				]}
			/>
			<View
				style={[
					styles.potLip,
					{
						left: s(146),
						top: s(258),
						width: s(126),
						height: s(28),
						borderRadius: s(16),
						backgroundColor: "#8C5739",
					},
				]}
			/>
			<View
				style={[
					styles.plantPot,
					{
						left: s(156),
						top: s(278),
						width: s(106),
						height: s(92),
						borderBottomLeftRadius: s(28),
						borderBottomRightRadius: s(28),
						borderTopLeftRadius: s(20),
						borderTopRightRadius: s(20),
					},
				]}
			/>
			<View
				style={[
					styles.leaf,
					{
						left: s(136),
						top: s(150),
						width: s(64),
						height: s(132),
						borderRadius: s(40),
						transform: [{ rotate: "-26deg" }],
					},
				]}
			/>
			<View
				style={[
					styles.leaf,
					{
						left: s(172),
						top: s(132),
						width: s(76),
						height: s(156),
						borderRadius: s(44),
						transform: [{ rotate: "-6deg" }],
					},
				]}
			/>
			<View
				style={[
					styles.leaf,
					{
						left: s(224),
						top: s(148),
						width: s(66),
						height: s(136),
						borderRadius: s(40),
						transform: [{ rotate: "22deg" }],
					},
				]}
			/>
			<View
				style={[
					styles.stemLine,
					{ left: s(202), top: s(208), width: s(6), height: s(98), borderRadius: s(3) },
				]}
			/>

			<MaterialCommunityIcons
				name="weather-sunny"
				size={s(50)}
				color="#F1B949"
				style={[styles.floatingIcon, { left: s(52), top: s(88) }]}
			/>
			<MaterialCommunityIcons
				name="watering-can-outline"
				size={s(70)}
				color="#7A9294"
				style={[
					styles.floatingIcon,
					{
						left: s(38),
						top: s(238),
						transform: [{ rotate: "-18deg" }],
					},
				]}
			/>
			<MaterialCommunityIcons
				name="flower-outline"
				size={s(64)}
				color="#E97465"
				style={[
					styles.floatingIcon,
					{
						left: s(272),
						top: s(126),
						transform: [{ rotate: "10deg" }],
					},
				]}
			/>
			<MaterialCommunityIcons
				name="bee-flower"
				size={s(56)}
				color="#443D2F"
				style={[
					styles.floatingIcon,
					{
						left: s(272),
						top: s(270),
						transform: [{ rotate: "14deg" }],
					},
				]}
			/>

			{renderBottomCopy({ story, s })}
			<StoryShelf
				backgroundColor="rgba(146, 153, 128, 0.56)"
				icons={[
					{ backgroundColor: "#3E6D49", icon: "sprout", iconColor: "#D9F2A7" },
					{ backgroundColor: "#E99B54", icon: "flower-outline", iconColor: "#732C14" },
					{ backgroundColor: "#EFF1CA", icon: "weather-sunny", iconColor: "#C48912" },
					{ backgroundColor: "#6E8E67", icon: "water-outline", iconColor: "#EAF8FF" },
					{ backgroundColor: "#B8D0E7", icon: "leaf", iconColor: "#406C3D" },
				]}
				s={s}
			/>
		</>
	);
}

function renderHabitsVariant({ s, story }: VariantRendererProps) {
	return (
		<>
			<View style={[styles.fill, { backgroundColor: "#6F808A" }]} />
			<View
				style={[
					styles.linearTop,
					{
						height: s(154),
						backgroundColor: "rgba(255, 255, 255, 0.14)",
					},
				]}
			/>
			<View
				style={[
					styles.linearBottom,
					{
						height: s(232),
						backgroundColor: "rgba(34, 45, 55, 0.26)",
					},
				]}
			/>
			<View
				style={[
					styles.paperCard,
					{
						left: s(92),
						top: s(110),
						width: s(192),
						height: s(236),
						borderRadius: s(34),
						backgroundColor: "#F0EBDF",
						transform: [{ rotate: "-7deg" }],
					},
				]}
			>
				<View
					style={[
						styles.paperBlock,
						{
							top: s(28),
							left: s(24),
							width: s(48),
							height: s(48),
							borderRadius: s(16),
							backgroundColor: "#F0B764",
						},
					]}
				/>
				{[0, 1, 2, 3].map((line) => (
					<View
						key={line.toString()}
						style={[
							styles.checkRow,
							{
								top: s(104 + line * 28),
								left: s(24),
								gap: s(8),
							},
						]}
					>
						<MaterialCommunityIcons
							name="check-circle-outline"
							size={s(18)}
							color="#5E8A68"
						/>
						<View
							style={[
								styles.paperLine,
								{
									position: "relative",
									width: s(line === 2 ? 92 : 112),
									height: s(7),
									borderRadius: s(999),
									top: 0,
									left: 0,
								},
							]}
						/>
					</View>
				))}
			</View>
			<View
				style={[
					styles.stickyNote,
					{
						left: s(262),
						top: s(156),
						width: s(72),
						height: s(72),
						borderRadius: s(18),
						transform: [{ rotate: "8deg" }],
					},
				]}
			/>
			<View
				style={[
					styles.stickyNote,
					{
						left: s(52),
						top: s(208),
						width: s(64),
						height: s(64),
						borderRadius: s(16),
						backgroundColor: "#9AD4C9",
						transform: [{ rotate: "-10deg" }],
					},
				]}
			/>
			<View
				style={[
					styles.timerDisc,
					{
						left: s(242),
						top: s(252),
						width: s(88),
						height: s(88),
						borderRadius: s(44),
					},
				]}
			/>
			<View
				style={[
					styles.timerHand,
					{
						left: s(286),
						top: s(272),
						width: s(5),
						height: s(26),
						borderRadius: s(3),
					},
				]}
			/>
			<View
				style={[
					styles.timerHand,
					{
						left: s(286),
						top: s(292),
						width: s(22),
						height: s(5),
						borderRadius: s(3),
						transform: [{ rotate: "28deg" }],
					},
				]}
			/>
			<View
				style={[
					styles.pen,
					{
						left: s(78),
						top: s(324),
						width: s(132),
						height: s(16),
						borderRadius: s(8),
						backgroundColor: "#F09B61",
						transform: [{ rotate: "-16deg" }],
					},
				]}
			/>
			<View
				style={[
					styles.penTip,
					{
						left: s(64),
						top: s(320),
						width: s(22),
						height: s(22),
						borderRadius: s(6),
						backgroundColor: "#ECD2BE",
						transform: [{ rotate: "-16deg" }],
					},
				]}
			/>

			{renderBottomCopy({ story, s })}
			<StoryShelf
				backgroundColor="rgba(91, 104, 116, 0.66)"
				icons={[
					{ backgroundColor: "#F1D288", icon: "timer-outline", iconColor: "#7B4C16" },
					{ backgroundColor: "#E7DACE", icon: "notebook-outline", iconColor: "#495565" },
					{ backgroundColor: "#85A9B5", icon: "check-circle-outline", iconColor: "#F8FBFF" },
					{ backgroundColor: "#293140", icon: "lightbulb-outline", iconColor: "#F2B54D" },
					{ backgroundColor: "#C6D86B", icon: "chart-line", iconColor: "#405422" },
				]}
				s={s}
			/>
		</>
	);
}

export function StoryCard({ borderRadius = 28, story }: StoryCardProps) {
	const { width } = useWindowDimensions();
	const isFullBleed = borderRadius === 0;
	const cardWidth = Math.max(
		0,
		isFullBleed ? width : Math.min(width - 48, baseCardWidth),
	);
	const scale = Math.max(cardWidth, 0) / baseCardWidth;
	const s = (value: number) => value * scale;
	const cardHeight = baseCardHeight * scale;

	return (
		<View
			style={[
				styles.card,
				borderRadius > 0 && styles.cardShadow,
				{
					width: cardWidth,
					height: cardHeight,
					borderRadius,
				},
			]}
		>
			{story.variant === "journal" &&
				renderJournalVariant({ cardHeight, s, story })}
			{story.variant === "stem" && renderStemVariant({ cardHeight, s, story })}
			{story.variant === "garden" &&
				renderGardenVariant({ cardHeight, s, story })}
			{story.variant === "habits" &&
				renderHabitsVariant({ cardHeight, s, story })}
		</View>
	);
}

const styles = StyleSheet.create({
	card: {
		overflow: "hidden",
	},
	cardShadow: {
		shadowColor: "#1B1D22",
		shadowOffset: { width: 0, height: 16 },
		shadowOpacity: 0.16,
		shadowRadius: 28,
		elevation: 18,
	},
	fill: {
		...StyleSheet.absoluteFillObject,
	},
	linearTop: {
		position: "absolute",
		left: 0,
		right: 0,
		top: 0,
	},
	linearBottom: {
		position: "absolute",
		left: 0,
		right: 0,
		bottom: 0,
	},
	bottomEdgeFade: {
		position: "absolute",
		left: 0,
		right: 0,
	},
	radialGlow: {
		position: "absolute",
	},
	paperCard: {
		position: "absolute",
	},
	paperDot: {
		position: "absolute",
		width: 8,
		height: 8,
		borderRadius: 999,
		backgroundColor: "#B8B1A4",
	},
	paperLine: {
		position: "absolute",
		height: 7,
		borderRadius: 999,
		backgroundColor: "rgba(80, 94, 106, 0.18)",
	},
	paperBlock: {
		position: "absolute",
	},
	quotePlate: {
		position: "absolute",
		flexDirection: "row",
		alignItems: "center",
		gap: 14,
		paddingHorizontal: 20,
		backgroundColor: "rgba(255, 255, 255, 0.08)",
	},
	quoteLine: {
		backgroundColor: "rgba(255, 255, 255, 0.22)",
	},
	pen: {
		position: "absolute",
		backgroundColor: "#C88C5D",
	},
	penTip: {
		position: "absolute",
		backgroundColor: "#EFE3D3",
	},
	ellipseShadow: {
		position: "absolute",
		backgroundColor: "rgba(98, 78, 53, 0.18)",
	},
	bookBase: {
		position: "absolute",
		backgroundColor: "#C4C1AD",
	},
	bookPage: {
		position: "absolute",
		backgroundColor: "#D9D6C6",
	},
	greenBlob: {
		position: "absolute",
		backgroundColor: "#55B74E",
	},
	body: {
		position: "absolute",
		backgroundColor: "#438DCC",
	},
	head: {
		position: "absolute",
		backgroundColor: "#050505",
	},
	face: {
		position: "absolute",
		backgroundColor: "#C99D60",
	},
	glassesRing: {
		position: "absolute",
		borderColor: "#6B5A39",
		backgroundColor: "transparent",
	},
	glassesBridge: {
		position: "absolute",
		backgroundColor: "#6B5A39",
	},
	braid: {
		position: "absolute",
		alignItems: "center",
	},
	braidTie: {
		backgroundColor: "#E73F44",
	},
	braidBead: {
		backgroundColor: "#050505",
	},
	hand: {
		position: "absolute",
		backgroundColor: "#C99D60",
	},
	floatingIcon: {
		position: "absolute",
	},
	plantPot: {
		position: "absolute",
		backgroundColor: "#9D6241",
	},
	potLip: {
		position: "absolute",
	},
	leaf: {
		position: "absolute",
		backgroundColor: "#447E3D",
	},
	stemLine: {
		position: "absolute",
		backgroundColor: "#376E33",
	},
	stickyNote: {
		position: "absolute",
		backgroundColor: "#F3C964",
	},
	timerDisc: {
		position: "absolute",
		backgroundColor: "#A8C0CF",
	},
	timerHand: {
		position: "absolute",
		backgroundColor: "#354654",
	},
	copyBlock: {
		position: "absolute",
	},
	eyebrow: {
		fontWeight: "800",
	},
	title: {
		fontWeight: "800",
	},
	subtitle: {
		fontWeight: "500",
	},
	iconShelf: {
		position: "absolute",
		left: 0,
		right: 0,
		bottom: 0,
	},
	iconShelfRow: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
	},
	shelfIcon: {
		alignItems: "center",
		justifyContent: "center",
		overflow: "hidden",
	},
	shelfLabel: {
		fontWeight: "800",
	},
	checkRow: {
		position: "absolute",
		flexDirection: "row",
		alignItems: "center",
	},
});
