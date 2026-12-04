export const locales = ['en', 'vi'] as const
export type Locale = (typeof locales)[number]

export const siteName = 'Spaceflight Atlas'

export const ui = {
  en: {
    language: 'Language', navigation: 'Main navigation', missions: 'Missions', skip: 'Skip to the trajectory', journey: 'Mission trajectory',
    mission: 'Mission', organization: 'Organization', launchDate: 'Launch date', missionDescription: 'Description',
    missionEnd: 'End date', missionDates: 'Dates', missionActive: 'Active',
    skipMissions: 'Skip to the mission list', homeDescription: 'Explore spacecraft trajectories and mission milestones.',
    overview: 'Overview', tilted: 'Tilted', flyby: 'Flyby', sunCenter: 'Sun-centered view', centered: 'Centered on',
    timeline: 'Mission timeline', time: 'Position in time', play: 'Play', pause: 'Pause', loading: 'Loading trajectory…',
    loadError: 'The trajectory could not load. Reload the page to try again.', current: 'Current view', return: 'Back to overview',
    completed: 'Completed', planned: 'Planned event', observed: 'Mission path', predicted: 'Predicted trajectory',
    approximate: 'Approximate trajectory', before: 'Before', after: 'After',
    speed: 'Speed relative to the Sun', speedContext: 'Sampled 6 hours on either side of closest approach.',
    showSpeed: 'Show speed', relativeTo: 'Relative to', relativeToSun: 'Relative to the Sun',
    detail: 'View flyby', events: 'Mission milestones', source: 'Mission source', data: 'About the data',
    sinceLaunch: 'since launch', estimatedSinceLaunch: 'since launch, estimated',
    bodiesTitle: 'Solar System bodies',
    skipBodies: 'Skip to the Solar System bodies', bodiesDescription: 'Explore illustrations of the Sun, planets and other Solar System bodies.',
    sun: 'Sun', mercury: 'Mercury', venus: 'Venus', earth: 'Earth', mars: 'Mars', jupiter: 'Jupiter', saturn: 'Saturn', uranus: 'Uranus', neptune: 'Neptune', moon: 'Moon',
    pluto: 'Pluto', arrokoth: 'Arrokoth',
    mapNote: 'Orbits are shown over the mission timeline. Body markers are enlarged.', closeNote: 'The body and the flight path share a distance scale.',
    ringNote: 'Ring sizes and angles are stylized.', offsetPortraitNote: 'The planet illustration is offset slightly to make the path easier to see.',
    tiltedNote: 'Viewed edge-on at the same scale as Overview. The dashed blue line marks the ecliptic plane, with north above it.',
    approxNote: 'This part of the flight path uses an approximate JPL trajectory.',
    predictedNote: 'NASA confirmed this event. The plotted path comes from a JPL prediction made before it occurred.',
    dataNote: 'Paths use geometric JPL Horizons samples in the ecliptic J2000 frame, interpolated between samples. All positions share the same UTC clock.',
    speedNote: 'Speed is interpolated between JPL samples in the reference frame shown next to the reading.',
    cursor: 'Time cursor', scale: 'Distance scale', utc: 'UTC', expand: 'Source and visualization notes',
  },
  vi: {
    language: 'Ngôn ngữ', navigation: 'Điều hướng chính', missions: 'Nhiệm vụ', skip: 'Đến quỹ đạo', journey: 'Quỹ đạo nhiệm vụ',
    mission: 'Nhiệm vụ', organization: 'Tổ chức', launchDate: 'Ngày phóng', missionDescription: 'Mô tả',
    missionEnd: 'Kết thúc', missionDates: 'Thời gian', missionActive: 'Đang hoạt động',
    skipMissions: 'Đến danh sách nhiệm vụ', homeDescription: 'Khám phá quỹ đạo tàu vũ trụ và các mốc của từng nhiệm vụ.',
    overview: 'Toàn cảnh', tilted: 'Góc nghiêng', flyby: 'Bay sượt', sunCenter: 'Mặt Trời làm tâm', centered: 'Tâm tọa độ',
    timeline: 'Dòng thời gian nhiệm vụ', time: 'Vị trí theo thời gian', play: 'Phát', pause: 'Tạm dừng', loading: 'Đang tải quỹ đạo…',
    loadError: 'Không tải được quỹ đạo. Hãy tải lại trang để thử lại.', current: 'Góc nhìn hiện tại', return: 'Về toàn cảnh',
    completed: 'Đã diễn ra', planned: 'Mốc dự kiến', observed: 'Đường bay nhiệm vụ', predicted: 'Quỹ đạo dự báo',
    approximate: 'Quỹ đạo xấp xỉ', before: 'Trước', after: 'Sau',
    speed: 'Tốc độ so với Mặt Trời', speedContext: 'Đo tại hai thời điểm cách lúc tiếp cận gần nhất 6 giờ.',
    showSpeed: 'Hiện tốc độ', relativeTo: 'So với', relativeToSun: 'So với Mặt Trời',
    detail: 'Xem lần bay sượt', events: 'Các mốc nhiệm vụ', source: 'Nguồn nhiệm vụ', data: 'Về dữ liệu',
    sinceLaunch: 'kể từ lúc phóng', estimatedSinceLaunch: 'kể từ lúc phóng, ước tính',
    bodiesTitle: 'Thiên thể trong Hệ Mặt Trời',
    skipBodies: 'Đến danh sách thiên thể', bodiesDescription: 'Khám phá hình minh họa Mặt Trời, các hành tinh và những thiên thể khác trong Hệ Mặt Trời.',
    sun: 'Mặt Trời', mercury: 'Sao Thủy', venus: 'Sao Kim', earth: 'Trái Đất', mars: 'Sao Hỏa', jupiter: 'Sao Mộc', saturn: 'Sao Thổ', uranus: 'Sao Thiên Vương', neptune: 'Sao Hải Vương', moon: 'Mặt Trăng',
    pluto: 'Sao Diêm Vương', arrokoth: 'Arrokoth',
    mapNote: 'Quỹ đạo được vẽ trong khoảng thời gian hiển thị trên dòng thời gian. Kích thước các chấm được phóng đại.', closeNote: 'Thiên thể và đường bay dùng cùng tỷ lệ khoảng cách.',
    ringNote: 'Kích thước và góc nghiêng của vành được cách điệu.', offsetPortraitNote: 'Hình hành tinh được dịch nhẹ để dễ thấy đường bay.',
    tiltedNote: 'Nhìn ngang với cùng tỷ lệ Toàn cảnh. Đường đứt màu xanh đánh dấu mặt phẳng hoàng đạo, phía bắc nằm bên trên.',
    approxNote: 'Đoạn đường bay này dùng quỹ đạo xấp xỉ từ JPL.',
    predictedNote: 'NASA đã xác nhận mốc này. Đường bay hiển thị lấy từ dữ liệu JPL dự báo trước sự kiện.',
    dataNote: 'Đường bay nội suy giữa các mẫu tọa độ hình học JPL Horizons trong hệ hoàng đạo J2000. Tất cả vị trí dùng cùng một đồng hồ UTC.',
    speedNote: 'Tốc độ được nội suy giữa các mẫu JPL trong hệ quy chiếu ghi cạnh số đo.',
    cursor: 'Con trỏ thời gian', scale: 'Tỷ lệ khoảng cách', utc: 'UTC', expand: 'Nguồn và cách đọc quỹ đạo',
  },
}

export const bodyGroupLabels = {
  en: {
    star: 'Star',
    'rocky-planets': 'Rocky planets',
    'gas-giants': 'Gas giants',
    'ice-giants': 'Ice giants',
    'kuiper-belt': 'Kuiper Belt objects',
    'natural-satellites': 'Natural satellites',
  },
  vi: {
    star: 'Ngôi sao',
    'rocky-planets': 'Hành tinh đá',
    'gas-giants': 'Hành tinh khí khổng lồ',
    'ice-giants': 'Hành tinh băng khổng lồ',
    'kuiper-belt': 'Thiên thể Vành đai Kuiper',
    'natural-satellites': 'Vệ tinh tự nhiên',
  },
}

export const bodyDescriptions = {
  en: {
    sun: 'The star at the center of the Solar System',
    mercury: 'Gray rock and impact craters', venus: 'Thick cloud cover', earth: 'Continents and oceans', mars: 'Rust-colored terrain',
    jupiter: 'Faint dust rings', saturn: 'Broad rings with dark gaps', uranus: 'Narrow, tilted rings', neptune: 'Faint rings with brighter arcs',
    pluto: 'A dwarf planet with a heart-shaped feature', arrokoth: 'A reddish, two-lobed Kuiper Belt object',
    moon: 'Earth’s natural satellite',
  },
  vi: {
    sun: 'Ngôi sao ở trung tâm Hệ Mặt Trời',
    mercury: 'Đá xám, nhiều hố va chạm', venus: 'Lớp mây dày', earth: 'Lục địa và đại dương', mars: 'Địa hình đỏ gạch',
    jupiter: 'Vành bụi mảnh, mờ', saturn: 'Vành rộng, có khe tối', uranus: 'Vành hẹp, nghiêng mạnh', neptune: 'Vành mờ, có cung sáng hơn',
    pluto: 'Hành tinh lùn có vùng địa hình hình trái tim', arrokoth: 'Thiên thể Vành đai Kuiper màu đỏ, gồm hai thùy',
    moon: 'Vệ tinh tự nhiên của Trái Đất',
  },
}

const voyagerTimes = 'https://nssdc.gsfc.nasa.gov/planetary/voyager-periapse.html'
const clipperTimeline = 'https://science.nasa.gov/mission/europa-clipper/mission-timeline/'
const earthFlyby = 'https://science.nasa.gov/blogs/europa-clipper/2026/12/03/nasas-europa-clipper-successfully-completes-earth-gravity-assist/'
const marsFlyby = 'https://science.nasa.gov/blog/visiting-mars-on-the-way-to-the-outer-solar-system/'
const newHorizons = 'https://science.nasa.gov/mission/new-horizons/'
const arrokothFlyby = 'https://science.nasa.gov/solar-system/kuiper-belt/arrokoth-2014-mu69/facts/'
const cassini = 'https://science.nasa.gov/mission/cassini/'
const cassiniCruise = 'https://science.nasa.gov/mission/cassini-huygens/'
const cassiniInsertion = 'https://science.nasa.gov/learn/basics-of-space-flight/soitl/'

type EventCopy = { label: string; title: string; text: string; date?: string; metric?: string; url?: string }
type MissionCopy = { subtitle: string; url: string; events: Record<string, EventCopy> }

export const content: Record<Locale, Record<string, MissionCopy>> = {
  en: {
    'europa-clipper': {
      subtitle: 'A journey to Jupiter’s icy moon, with a carefully timed return past Earth.', url: clipperTimeline,
      events: {
        launch: { label: 'Launch', title: 'Leaving Earth', text: 'A Falcon Heavy launched Europa Clipper from Florida. The spacecraft began a journey that would use two planetary flybys to reach Jupiter.' },
        mars: { label: 'Mars flyby', title: 'Why slow down at Mars?', text: 'Mars bent Clipper’s path and reduced its speed around the Sun by about 2 km/s. That change put the spacecraft on course to meet Earth for its next gravity assist.', metric: '884 km above Mars', url: marsFlyby },
        earth: { label: 'Earth flyby', title: 'Why fly back to Earth?', text: 'Earth itself is moving around the Sun. Clipper passed close enough for Earth’s gravity to bend its path and increase its speed around the Sun. That gravity assist sent it toward Jupiter while saving propellant.', metric: '3,228 km above Earth', url: earthFlyby },
        jupiter: { label: 'Jupiter arrival', title: 'Braking into Jupiter orbit', text: 'Clipper is scheduled to use its engines to slow down so Jupiter’s gravity can capture it. The spacecraft will orbit Jupiter and make repeated close passes of Europa.', date: 'Apr 2030' },
      },
    },
    'new-horizons': {
      subtitle: 'A boost from Jupiter on the way to Pluto and Arrokoth.', url: newHorizons,
      events: {
        launch: { label: 'Launch', title: 'Leaving Earth for Pluto', text: 'An Atlas V carrying New Horizons lifted off from Cape Canaveral. The JPL flight path shown here starts at 19:51 UTC, 51 minutes after launch.' },
        jupiter: { label: 'Jupiter flyby', title: 'A shortcut to Pluto', text: 'New Horizons used Jupiter’s gravity to pick up speed around the Sun and reach Pluto three years sooner. It also photographed several of Jupiter’s moons.' },
        pluto: { label: 'Pluto flyby', title: 'A close look at Pluto', text: 'New Horizons became the first spacecraft to explore Pluto and its moons up close. Images revealed a vast, heart-shaped region on Pluto, with a broad plain of nitrogen ice on its western side.' },
        arrokoth: { label: 'Arrokoth flyby', title: 'Two lobes in the Kuiper Belt', text: 'Beyond Pluto, New Horizons photographed two reddish lobes joined at a narrow neck. Arrokoth is only about 36 km long, so its outline is tiny at the scale of this flyby.', metric: 'About 3,538 km from Arrokoth', url: arrokothFlyby },
      },
    },
    'cassini-huygens': {
      subtitle: 'Four gravity assists on the way from Earth to Saturn orbit, 1997–2004.', url: cassini,
      events: {
        launch: { label: 'Launch', title: 'Leaving Earth with Huygens', text: 'Cassini lifted off from Cape Canaveral carrying ESA’s Huygens probe. The flight path shown here begins about 43 minutes after launch.', url: cassiniCruise },
        'venus-1': { label: 'Venus flyby 1', title: 'Inward to gain speed', text: 'Cassini first headed inward toward Venus. The flyby increased its speed relative to the Sun and sent it onto a path that brought it back to Venus the following year.', url: cassiniCruise },
        'venus-2': { label: 'Venus flyby 2', title: 'A second boost from Venus', text: 'Cassini passed Venus again. This encounter bent its path toward Earth for the next gravity assist less than two months later.', url: cassiniCruise },
        earth: { label: 'Earth flyby', title: 'Back to Earth, then out to Jupiter', text: 'Cassini returned to Earth nearly two years after launch. Earth’s gravity redirected the spacecraft and increased its speed around the Sun for the trip to Jupiter.', url: cassiniCruise },
        jupiter: { label: 'Jupiter flyby', title: 'The final boost toward Saturn', text: 'Cassini passed about 10 million km from Jupiter. Even at that distance, Jupiter’s gravity changed the path and speed of the spacecraft as it continued toward Saturn.', url: cassiniCruise },
        saturn: { label: 'Saturn orbit insertion', title: 'Braking into orbit around Saturn', text: 'Cassini fired its main engine for about 96 minutes to slow down. The burn ended at 02:48 UTC aboard the spacecraft, completing the maneuver that put Cassini into orbit around Saturn.', url: cassiniInsertion },
      },
    },
    'voyager-1': {
      subtitle: 'A close pass of Titan sent one of the twin spacecraft north of the planetary plane.', url: 'https://science.nasa.gov/mission/voyager/voyager-1/',
      events: {
        launch: { label: 'Launch', title: 'The second to launch', text: 'Voyager 1 launched after Voyager 2, then took a faster route and reached Jupiter first.' },
        jupiter: { label: 'Jupiter flyby', title: 'From Jupiter to Saturn', text: 'Voyager 1 explored Jupiter and several of its moons. Jupiter’s gravity changed the path and carried the spacecraft onward toward Saturn.', url: voyagerTimes },
        saturn: { label: 'Saturn flyby', title: 'Why leave the planetary plane?', text: 'The encounter was designed for a close look at Titan. The resulting path past Saturn sent Voyager 1 north of the ecliptic, the plane near which the other planets orbit. Switch to Tilted to see that departure.', url: voyagerTimes },
      },
    },
    'voyager-2': {
      subtitle: 'Four giant planets, connected by one sequence of flybys.', url: 'https://science.nasa.gov/mission/voyager/voyager-2/',
      events: {
        launch: { label: 'Launch', title: 'A rare planetary alignment', text: 'Voyager 2 took a route that could use a series of close planetary passes to reach all four giant planets.' },
        jupiter: { label: 'Jupiter flyby', title: 'Jupiter sets up Saturn', text: 'Leaving Jupiter after its first giant-planet encounter, Voyager 2 headed toward Saturn. Its route preserved the option of continuing farther out.', url: voyagerTimes },
        saturn: { label: 'Saturn flyby', title: 'Saturn opens the way to Uranus', text: 'The mission aimed Voyager 2’s pass at Saturn so the planet’s gravity would steer it toward Uranus. This choice took it on a different route from Voyager 1.', url: voyagerTimes },
        uranus: { label: 'Uranus flyby', title: 'One more push toward Neptune', text: 'Voyager 2 became the first spacecraft to fly by Uranus. The geometry of the encounter sent it on toward Neptune.', url: voyagerTimes },
        neptune: { label: 'Neptune flyby', title: 'The last planetary encounter', text: 'Voyager 2 flew close over Neptune’s north pole. Neptune’s gravity then turned it toward Triton and onto a route south of the planetary plane.', url: voyagerTimes },
      },
    },
  },
  vi: {
    'europa-clipper': {
      subtitle: 'Hành trình tới vệ tinh băng giá của Sao Mộc, qua một lần trở lại Trái Đất đúng thời điểm.', url: clipperTimeline,
      events: {
        launch: { label: 'Phóng tàu', title: 'Rời Trái Đất', text: 'Tên lửa Falcon Heavy đưa Europa Clipper rời Florida. Tàu bắt đầu hành trình dùng hai lần bay sượt hành tinh để tới Sao Mộc.' },
        mars: { label: 'Bay sượt Sao Hỏa', title: 'Vì sao phải giảm tốc ở Sao Hỏa?', text: 'Sao Hỏa bẻ cong đường bay và làm Clipper chậm đi khoảng 2 km/s so với Mặt Trời. Nhờ thay đổi đó, tàu gặp lại Trái Đất để thực hiện lần hỗ trợ hấp dẫn tiếp theo.', metric: 'Cách bề mặt Sao Hỏa 884 km', url: marsFlyby },
        earth: { label: 'Bay sượt Trái Đất', title: 'Vì sao tàu quay lại Trái Đất?', text: 'Trái Đất cũng đang chuyển động quanh Mặt Trời. Khi Clipper lướt qua, lực hấp dẫn của Trái Đất bẻ cong đường bay và tăng tốc cho tàu so với Mặt Trời. Cú hỗ trợ hấp dẫn này đưa tàu hướng tới Sao Mộc và tiết kiệm nhiên liệu.', metric: 'Cách bề mặt Trái Đất 3.228 km', url: earthFlyby },
        jupiter: { label: 'Đến Sao Mộc', title: 'Giảm tốc để vào quỹ đạo Sao Mộc', text: 'Dự kiến Clipper dùng động cơ giảm tốc để lực hấp dẫn của Sao Mộc giữ tàu lại. Từ quỹ đạo quanh Sao Mộc, tàu sẽ nhiều lần bay gần vệ tinh Europa.', date: 'Tháng 4/2030' },
      },
    },
    'new-horizons': {
      subtitle: 'Lấy đà từ Sao Mộc trên đường đến Sao Diêm Vương và Arrokoth.', url: newHorizons,
      events: {
        launch: { label: 'Phóng tàu', title: 'Rời Trái Đất, hướng tới Sao Diêm Vương', text: 'Tên lửa Atlas V mang New Horizons cất cánh từ Mũi Canaveral. Đường bay theo dữ liệu JPL trên biểu đồ bắt đầu lúc 19:51 UTC, 51 phút sau khi phóng.' },
        jupiter: { label: 'Bay sượt Sao Mộc', title: 'Rút ngắn đường đến Sao Diêm Vương', text: 'New Horizons dùng lực hấp dẫn của Sao Mộc để tăng tốc so với Mặt Trời và đến Sao Diêm Vương sớm hơn ba năm. Tàu cũng chụp ảnh một số vệ tinh của Sao Mộc.' },
        pluto: { label: 'Bay sượt Sao Diêm Vương', title: 'Nhìn cận cảnh Sao Diêm Vương', text: 'New Horizons là tàu đầu tiên quan sát Sao Diêm Vương và các vệ tinh của nó ở cự ly gần. Ảnh chụp cho thấy một vùng rộng có hình trái tim, với đồng bằng băng nitơ ở nửa phía tây.' },
        arrokoth: { label: 'Bay sượt Arrokoth', title: 'Hai thùy ở Vành đai Kuiper', text: 'Sau khi vượt qua Sao Diêm Vương, New Horizons chụp được hai thùy đỏ nối với nhau qua một eo hẹp. Arrokoth chỉ dài khoảng 36 km nên hình của nó rất nhỏ ở tỷ lệ của cảnh bay sượt.', metric: 'Cách Arrokoth khoảng 3.538 km', url: arrokothFlyby },
      },
    },
    'cassini-huygens': {
      subtitle: 'Bốn lần hỗ trợ hấp dẫn trên đường từ Trái Đất đến quỹ đạo Sao Thổ, 1997–2004.', url: cassini,
      events: {
        launch: { label: 'Phóng tàu', title: 'Rời Trái Đất cùng Huygens', text: 'Cassini cất cánh từ Mũi Canaveral, mang theo tàu thăm dò Huygens của ESA. Đường bay trên biểu đồ bắt đầu khoảng 43 phút sau khi phóng.', url: cassiniCruise },
        'venus-1': { label: 'Bay sượt Sao Kim lần 1', title: 'Vòng vào gần Mặt Trời để lấy đà', text: 'Cassini bay vào phía trong để gặp Sao Kim. Lần bay sượt này tăng tốc cho tàu so với Mặt Trời và đưa tàu lên đường quay lại Sao Kim vào năm sau.', url: cassiniCruise },
        'venus-2': { label: 'Bay sượt Sao Kim lần 2', title: 'Lấy đà lần nữa từ Sao Kim', text: 'Cassini lại lướt qua Sao Kim. Lần tiếp cận này bẻ hướng đường bay về phía Trái Đất cho lần hỗ trợ hấp dẫn tiếp theo, chưa đầy hai tháng sau.', url: cassiniCruise },
        earth: { label: 'Bay sượt Trái Đất', title: 'Quay lại Trái Đất để hướng tới Sao Mộc', text: 'Cassini gặp lại Trái Đất gần hai năm sau khi phóng. Lực hấp dẫn của Trái Đất đổi hướng đường bay và tăng tốc cho tàu so với Mặt Trời trên chặng tới Sao Mộc.', url: cassiniCruise },
        jupiter: { label: 'Bay sượt Sao Mộc', title: 'Lần lấy đà cuối trước khi tới Sao Thổ', text: 'Cassini bay cách Sao Mộc khoảng 10 triệu km. Ngay ở khoảng cách đó, lực hấp dẫn của Sao Mộc vẫn làm đổi hướng và tốc độ của tàu trên đường tới Sao Thổ.', url: cassiniCruise },
        saturn: { label: 'Vào quỹ đạo Sao Thổ', title: 'Giảm tốc để vào quỹ đạo Sao Thổ', text: 'Cassini đốt động cơ chính khoảng 96 phút để giảm tốc. Động cơ ngừng đốt lúc 02:48 UTC tại tàu, hoàn tất thao tác đưa Cassini vào quỹ đạo Sao Thổ.', url: cassiniInsertion },
      },
    },
    'voyager-1': {
      subtitle: 'Lần tiếp cận Titan đưa một trong hai tàu Voyager lên phía bắc mặt phẳng quỹ đạo các hành tinh.', url: 'https://science.nasa.gov/mission/voyager/voyager-1/',
      events: {
        launch: { label: 'Phóng tàu', title: 'Phóng sau, đến trước', text: 'Voyager 1 rời Trái Đất sau Voyager 2. Nhờ đường bay nhanh hơn, tàu đến Sao Mộc trước.' },
        jupiter: { label: 'Bay sượt Sao Mộc', title: 'Từ Sao Mộc tới Sao Thổ', text: 'Voyager 1 quan sát Sao Mộc và một số vệ tinh của hành tinh này. Lực hấp dẫn của Sao Mộc đổi hướng đường bay để tàu tiếp tục tới Sao Thổ.', url: voyagerTimes },
        saturn: { label: 'Bay sượt Sao Thổ', title: 'Vì sao tàu rời mặt phẳng quỹ đạo?', text: 'Đường bay được thiết kế để tàu tiếp cận gần Titan. Sau khi qua Sao Thổ, tàu đi lên phía bắc mặt phẳng hoàng đạo, nơi phần lớn hành tinh chuyển động gần đó. Hãy bật Góc nghiêng để thấy đường bay nhô lên.', url: voyagerTimes },
      },
    },
    'voyager-2': {
      subtitle: 'Bốn hành tinh khổng lồ nối với nhau qua một chuỗi bay sượt.', url: 'https://science.nasa.gov/mission/voyager/voyager-2/',
      events: {
        launch: { label: 'Phóng tàu', title: 'Một dịp hiếm có', text: 'Vị trí của các hành tinh cho phép Voyager 2 lần lượt bay sượt để tiếp cận cả bốn hành tinh khổng lồ.' },
        jupiter: { label: 'Bay sượt Sao Mộc', title: 'Sao Mộc mở đường tới Sao Thổ', text: 'Sau lần gặp hành tinh khổng lồ đầu tiên, Voyager 2 bay về phía Sao Thổ. Hướng tiếp cận vẫn chừa cơ hội để tàu đi xa hơn.', url: voyagerTimes },
        saturn: { label: 'Bay sượt Sao Thổ', title: 'Sao Thổ mở đường tới Sao Thiên Vương', text: 'Nhóm nhiệm vụ chọn hướng bay sượt để lực hấp dẫn của Sao Thổ đưa tàu về phía Sao Thiên Vương. Lựa chọn này tạo ra hành trình khác với Voyager 1.', url: voyagerTimes },
        uranus: { label: 'Bay sượt Sao Thiên Vương', title: 'Tiếp tục tới Sao Hải Vương', text: 'Voyager 2 là tàu đầu tiên bay sượt Sao Thiên Vương. Hướng rời hành tinh sau lần tiếp cận đưa tàu tiếp tục đến Sao Hải Vương.', url: voyagerTimes },
        neptune: { label: 'Bay sượt Sao Hải Vương', title: 'Lần gặp hành tinh cuối cùng', text: 'Voyager 2 bay gần phía cực bắc Sao Hải Vương. Lực hấp dẫn của hành tinh đưa tàu qua Triton rồi hướng xuống phía nam mặt phẳng quỹ đạo các hành tinh.', url: voyagerTimes },
      },
    },
  },
}
