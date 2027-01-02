// Vietnamese for the portfolio: each English text of portfolio.ts and its translation. When an English text changes, change
// its key here too; tests/unit.test.ts fails on a text with no translation and on a key nothing uses any more.

export const vi: Record<string, string> = {
  'Software engineer: full-stack web, backend systems and data':
    'Kỹ sư phần mềm: web full-stack, hệ thống backend và dữ liệu',
  'I build web systems end to end: Postgres schemas, APIs, interfaces, background jobs, CI and deploys.':
    'Tôi xây hệ thống web trọn vẹn từ đầu đến cuối: schema Postgres, API, giao diện, tác vụ nền, CI và triển khai.',
  'At TeenCare I work on the platform that recruits, schedules and pays its mentors, in production: job queues in Postgres, versioned pay rules, role-based access and Google Meet integration.':
    'Ở TeenCare, tôi làm nền tảng tuyển mentor, xếp lịch và trả lương cho họ, đang chạy thật: hàng đợi trong Postgres, luật lương có phiên bản, phân quyền theo vai trò và tích hợp Google Meet.',
  'Outside work I like problems that need a real algorithm: zero-knowledge proofs for wallet recovery, worlds and languages generated from a seed. I also build tools for working with AI coding agents.':
    'Ngoài công việc, tôi thích những bài toán cần thuật toán thật sự: bằng chứng không tiết lộ thông tin để khôi phục ví, thế giới và ngôn ngữ sinh ra từ một seed. Tôi cũng làm công cụ để làm việc với các AI agent viết code.',
  'Open to software engineering roles.': 'Sẵn sàng nhận công việc kỹ sư phần mềm.',
  'Recruiting, scheduling and pay, all running on one Postgres with job queues.':
    'Tuyển dụng, xếp lịch và trả lương, tất cả chạy trên một Postgres có hàng đợi.',
  Recruiting: 'Tuyển dụng',
  '14 states': '14 trạng thái',
  Scheduling: 'Xếp lịch',
  Pay: 'Trả lương',
  'versioned rules': 'luật có phiên bản',
  'job queues': 'hàng đợi',
  'TeenCare: mentor platform': 'TeenCare: nền tảng mentor',
  'Recruiting, scheduling and payroll for the mentors of an online education company, in production.':
    'Tuyển dụng, xếp lịch và trả lương cho mentor của một công ty giáo dục trực tuyến, đang chạy thật.',
  '2026 – now': '2026 – nay',
  'Full-stack engineer': 'Kỹ sư full-stack',
  'Pay rules are versioned: a new rule never changes old pay.':
    'Luật lương có phiên bản: luật mới không bao giờ làm đổi lương cũ.',
  '14-state recruitment lifecycle: ~60% of moves are automatic, ~10 days from applying to ready to teach (median).':
    'Quy trình tuyển dụng 14 trạng thái: ~60% bước chuyển là tự động, ~10 ngày từ lúc nộp đơn đến khi sẵn sàng dạy (trung vị).',
  'Job queues in Postgres, with retries and dead letters, instead of a message broker.':
    'Hàng đợi ngay trong Postgres, có thử lại và lưu job chết, thay cho message broker.',
  'TeenCare pairs teenagers with mentors for 1:1 coaching and small group classes taught over Google Meet. The mentor platform runs the mentor side end to end: recruiting and training applicants, scheduling classes, collecting attendance evidence from Meet, reports for parents, and mentor pay. I work across all of it as a full-stack engineer. This page is about the architecture that lets it grow: services that each own their data, job queues in Postgres, pay rules stored as versioned data, and written contracts between services.':
    'TeenCare kết nối thanh thiếu niên với mentor để học kèm 1:1 và học nhóm nhỏ qua Google Meet. Nền tảng mentor lo toàn bộ phía mentor: tuyển và đào tạo ứng viên, xếp lớp, thu thập bằng chứng điểm danh từ Meet, báo cáo cho phụ huynh và trả lương mentor. Tôi làm full-stack trên toàn bộ phần đó. Trang này nói về kiến trúc giúp nó lớn lên được: mỗi service sở hữu dữ liệu riêng, hàng đợi trong Postgres, luật lương lưu dưới dạng dữ liệu có phiên bản, và hợp đồng bằng văn bản giữa các service.',
  'deployable services from one monorepo': 'service triển khai từ một monorepo',
  'forward-only SQL migrations': 'migration SQL chỉ đi tới',
  'versioned OpenAPI contracts': 'hợp đồng OpenAPI có phiên bản',
  'mentor lifecycle states and audited transitions': 'trạng thái mentor và bước chuyển có ghi vết',
  'The problem': 'Vấn đề',
  'A mentor goes through many steps before teaching: an application, an interview, a group training, a test, a mock lesson, a contract, a profile. After that they teach several kinds of class, and each kind has its own rules for attendance, reports and pay.':
    'Một mentor phải qua nhiều bước trước khi dạy: nộp đơn, phỏng vấn, đào tạo nhóm, làm bài kiểm tra, dạy thử, ký hợp đồng, lập hồ sơ. Sau đó họ dạy nhiều loại lớp, mỗi loại có luật riêng về điểm danh, báo cáo và lương.',
  'The old system kept these rules in code branches and spread the data over several databases. Each new program or pay rule meant edits in many places, and mentors could not always see why they were paid what they were paid.':
    'Hệ thống cũ để các luật này trong nhánh code và rải dữ liệu ra nhiều database. Mỗi chương trình hay luật lương mới phải sửa ở nhiều nơi, và mentor không phải lúc nào cũng hiểu vì sao mình được trả chừng đó.',
  'What I built': 'Những gì tôi đã làm',
  'This page describes a platform built by a team. Teammates wrote most of the scheduling commands, the booking across two systems and the pay engine. My parts are:':
    'Trang này mô tả một nền tảng do cả team xây. Đồng nghiệp viết phần lớn các lệnh xếp lịch, việc đặt lịch qua hai hệ thống và bộ tính lương. Phần của tôi là:',
  'The mentor notice queue, its migrations and worker stage, and the cross-repo schedule and pause notices.':
    'Hàng đợi thông báo cho mentor, migration và phần worker của nó, cùng thông báo đổi lịch và tạm dừng trải trên nhiều repo.',
  'Most of the applicant funnel and mentor portal: the new applicant flow, training and mock-call booking, the teaching schedule with Google Calendar sync, earnings, AI-assisted session reports, lesson plans, and the portal in Vietnamese and English.':
    'Phần lớn luồng ứng viên và cổng mentor: quy trình ứng viên mới, đặt lịch đào tạo và gọi thử, lịch dạy đồng bộ Google Calendar, thu nhập, báo cáo buổi học có AI hỗ trợ, giáo án, và cổng bằng tiếng Việt lẫn tiếng Anh.',
  'Trainer reminders and co-host alerts, with unique indexes on the event log so an alert is sent once even with several API replicas.':
    'Nhắc lịch cho người đào tạo và cảnh báo co-host, dùng unique index trên nhật ký sự kiện để cảnh báo chỉ gửi một lần dù có nhiều bản sao API.',
  'Group-class rules: matching Meet rooms to the exact class occurrence instead of guessing, the attendance gate before reports, and attendance rate by class and teacher.':
    'Luật cho lớp nhóm: khớp phòng Meet với đúng buổi học thay vì đoán, bắt buộc điểm danh trước khi báo cáo, và tỉ lệ đi học theo lớp và giáo viên.',
  'The move from Neon to Supabase with both environments usable, the move from Cloudinary to Google Cloud Storage, and N+1 query and streaming fixes.':
    'Chuyển từ Neon sang Supabase mà cả hai môi trường vẫn dùng được, chuyển từ Cloudinary sang Google Cloud Storage, và sửa các lỗi truy vấn N+1 và streaming.',
  'Where it fits': 'Vị trí trong hệ thống',
  'The company runs two platforms. Other teams build the one for sales, subscriptions and families. My team builds the mentor platform, which owns everything about mentors, classes and sessions. The two talk mostly over HTTP contracts. They still share one Postgres, each with its own schemas, and in a few recorded places one reads or writes the other’s tables directly.':
    'Công ty có hai nền tảng. Các team khác làm nền tảng cho bán hàng, gói học và gia đình. Team tôi làm nền tảng mentor, nơi sở hữu mọi thứ về mentor, lớp và buổi học. Hai bên chủ yếu nói chuyện qua hợp đồng HTTP. Cả hai vẫn dùng chung một Postgres, mỗi bên có schema riêng, và còn vài chỗ một bên đọc hoặc ghi thẳng vào bảng của bên kia.',
  'Context diagram. On the left, the mentor platform: the mentor portal and staff admin call an applicant API and an LMS API, each with its own Postgres schema, and a worker claims jobs from the learning data. On the right, outside it: parent and sales apps call a core service, which calls the LMS API over an HTTP contract; a Meet extension sends attendance to the LMS API; the worker drives Google Calendar and Meet.':
    'Sơ đồ ngữ cảnh. Bên trái là nền tảng mentor: cổng mentor và trang quản trị gọi API ứng viên và API LMS, mỗi API có schema Postgres riêng, và một worker nhận job từ dữ liệu học tập. Bên phải, ngoài nền tảng: app phụ huynh và app bán hàng gọi service lõi, service này gọi API LMS qua hợp đồng HTTP; tiện ích Meet gửi điểm danh tới API LMS; worker điều khiển Google Calendar và Meet.',
  'Simplified. Green: the platform I work on. Dashed boxes: systems outside it.':
    'Đã giản lược. Màu xanh: nền tảng tôi làm. Ô nét đứt: hệ thống bên ngoài.',
  'mentor platform': 'nền tảng mentor',
  'company platform (other teams)': 'nền tảng công ty (team khác)',
  'Mentor portal · Staff admin': 'Cổng mentor · Quản trị',
  'Applicant API': 'API ứng viên',
  'LMS API': 'API LMS',
  Recruitment: 'Tuyển dụng',
  'Postgres schema': 'schema Postgres',
  Learning: 'Học tập',
  'job queues in Postgres': 'hàng đợi trong Postgres',
  'Parent and sales apps': 'App phụ huynh và bán hàng',
  'Core service': 'Service lõi',
  'sales, subscriptions, families': 'bán hàng, gói học, gia đình',
  'Meet extension': 'Tiện ích Meet',
  'in the mentor’s browser': 'trong trình duyệt của mentor',
  'events, Meet links, presence': 'sự kiện, link Meet, có mặt',
  'claims jobs': 'nhận job',
  'HTTP contract': 'hợp đồng HTTP',
  attendance: 'điểm danh',
  jobs: 'job',
  Architecture: 'Kiến trúc',
  'Five apps and three shared packages in one pnpm monorepo, deployed as six services. Two backends each own one Postgres schema. The frontends never touch a database. One worker runs every background queue, and the queues are tables in Postgres.':
    'Năm app và ba package dùng chung trong một monorepo pnpm, triển khai thành sáu service. Hai backend, mỗi bên sở hữu một schema Postgres. Frontend không bao giờ chạm vào database. Một worker chạy mọi hàng đợi nền, và các hàng đợi là bảng trong Postgres.',
  'Architecture diagram. The mentor portal and the staff admin both call the applicant API and the LMS API, which talk to each other over HTTP. Other services call the LMS API over HTTP. The applicant API owns the recruitment schema and the LMS API owns the learning schema; a migrator alone changes the learning schema. One worker claims jobs from the learning schema and drives Google Calendar and Meet, email and the in-app bell.':
    'Sơ đồ kiến trúc. Cổng mentor và trang quản trị đều gọi API ứng viên và API LMS, hai API này nói chuyện với nhau qua HTTP. Các service khác gọi API LMS qua HTTP. API ứng viên sở hữu schema tuyển dụng, API LMS sở hữu schema học tập; chỉ migrator được đổi schema học tập. Một worker nhận job từ schema học tập rồi điều khiển Google Calendar và Meet, email và chuông trong app.',
  'Six services: two frontends, two APIs, the migrator and the worker.':
    'Sáu service: hai frontend, hai API, migrator và worker.',
  'Mentor portal': 'Cổng mentor',
  'Next.js · applicants and mentors': 'Next.js · ứng viên và mentor',
  'Staff admin': 'Trang quản trị',
  'Next.js · recruiting, classes, pay': 'Next.js · tuyển, lớp, lương',
  'Express · lifecycle, roles': 'Express · vòng đời, vai trò',
  'Express · OpenAPI contracts': 'Express · hợp đồng OpenAPI',
  'Other services': 'Service khác',
  'core service, Meet extension,\nparent app': 'service lõi, tiện ích Meet,\napp phụ huynh',
  'Recruitment schema': 'Schema tuyển dụng',
  'lifecycle, events, permissions': 'vòng đời, sự kiện, quyền',
  'Learning schema': 'Schema học tập',
  'classes, sessions, evidence, pay': 'lớp, buổi, bằng chứng, lương',
  'runs once per deploy, then exits': 'chạy một lần mỗi deploy',
  'one process, every queue: calendar, evidence, notices, ops':
    'một tiến trình, mọi hàng đợi: lịch, bằng chứng, thông báo, vận hành',
  'Email + in-app bell': 'Email + chuông trong app',
  'One owner per database': 'Mỗi database một chủ',
  'Each service owns its data. The rule for reads and writes across domains is an HTTP contract owned by the other service, keyed by stable ids; the few direct ones left are exceptions to remove.':
    'Mỗi service sở hữu dữ liệu của mình. Quy tắc cho việc đọc hay ghi sang miền khác là đi qua hợp đồng HTTP do service kia sở hữu, dùng id ổn định làm khoá; vài chỗ còn truy cập thẳng là ngoại lệ cần gỡ dần.',
  'A script that runs in CI lists code that reaches data it should not. It still reports older cases, which are being cleaned up.':
    'Một script chạy trong CI liệt kê những đoạn code chạm tới dữ liệu không được phép. Nó vẫn còn báo các trường hợp cũ đang được dọn dần.',
  'Only a dedicated migrator holds the right to change the schema. It applies the ordered migrations once and exits; the other services wait until the migration they need exists, so services can deploy in any order.':
    'Chỉ một migrator riêng có quyền đổi schema. Nó chạy các migration theo thứ tự một lần rồi thoát; các service khác chờ đến khi migration chúng cần đã có, nên có thể deploy theo thứ tự nào cũng được.',
  'The schema location comes from configuration, so moving the data to a new Postgres provider, or running two environments side by side, was a configuration change.':
    'Vị trí schema lấy từ cấu hình, nên việc chuyển dữ liệu sang nhà cung cấp Postgres mới, hay chạy song song hai môi trường, chỉ là đổi cấu hình.',
  'Background work without a message broker': 'Tác vụ nền không cần message broker',
  'Most background work starts from a row written in the same database, so the queues are Postgres tables too. Every queue follows one pattern: claim a batch with FOR UPDATE SKIP LOCKED, take back a claim whose lock is too old, retry on a schedule, and stop at a dead state that a person can inspect.':
    'Phần lớn tác vụ nền bắt đầu từ một dòng vừa ghi trong cùng database, nên hàng đợi cũng là bảng Postgres. Mọi hàng đợi theo một khuôn: nhận một lô bằng FOR UPDATE SKIP LOCKED, lấy lại job bị khoá quá lâu, thử lại theo lịch, và dừng ở trạng thái chết để người vào xem.',
  'I built the mentor notice queue: email plus an in-app bell when a class is assigned, changes teacher, is cancelled or is about to end. It does not touch any code that writes schedules. It reads the session event log a little behind real time and re-reads a short window in case a long transaction committed late. Each notice has a dedupe key, so reading the same event twice is harmless.':
    'Tôi làm hàng đợi thông báo cho mentor: email kèm chuông trong app khi lớp được giao, đổi giáo viên, bị huỷ hoặc sắp kết thúc. Nó không đụng vào đoạn code nào ghi lịch. Nó đọc nhật ký sự kiện buổi học chậm hơn thời gian thực một chút, và đọc lại một khoảng ngắn phòng khi có transaction dài commit muộn. Mỗi thông báo có khoá chống trùng, nên đọc một sự kiện hai lần cũng vô hại.',
  'Data flow of the notice queue. Schedule changes from the admin, the APIs and scripts land in the session event log. A notice reader follows the log with a cursor and a re-read window and writes notice jobs with a unique dedupe key. The worker claims jobs with SKIP LOCKED and sends email with the same idempotency key on every attempt, plus an in-app bell. A failed job waits and goes back to the queue; after a fixed number of attempts it is marked dead for a person to inspect.':
    'Luồng dữ liệu của hàng đợi thông báo. Thay đổi lịch từ trang quản trị, API và script đi vào nhật ký sự kiện buổi học. Bộ đọc thông báo theo nhật ký bằng con trỏ và một khoảng đọc lại, rồi ghi job thông báo với khoá chống trùng duy nhất. Worker nhận job bằng SKIP LOCKED và gửi email với cùng một khoá idempotency ở mọi lần thử, kèm chuông trong app. Job lỗi thì chờ rồi quay lại hàng đợi; sau một số lần cố định, nó bị đánh dấu chết để người vào xem.',
  'Green: the parts I built. Nothing on the write path of a schedule change waits for a notice.':
    'Màu xanh: phần tôi làm. Không bước nào khi ghi thay đổi lịch phải chờ thông báo.',
  'Schedule changes': 'Thay đổi lịch',
  'admin, APIs, scripts': 'quản trị, API, script',
  'Session event log': 'Nhật ký sự kiện',
  'one row per change': 'mỗi thay đổi một dòng',
  'Notice reader': 'Bộ đọc thông báo',
  'cursor + re-read window': 'con trỏ + đọc lại',
  'Notice jobs': 'Job thông báo',
  'unique dedupe key': 'khoá chống trùng',
  'claim with SKIP LOCKED': 'nhận bằng SKIP LOCKED',
  'same idempotency key': 'cùng khoá idempotency',
  'In-app bell': 'Chuông trong app',
  'Retry later': 'Thử lại sau',
  'backoff: minutes to hours': 'giãn dần: phút đến giờ',
  Dead: 'Chết',
  'kept for a person to inspect': 'giữ lại để người xem',
  claim: 'nhận',
  failed: 'lỗi',
  'when due': 'đến hạn',
  'max tries': 'hết lượt thử',
  'Retries back off from minutes to hours; after a fixed number of attempts the job is marked dead.':
    'Các lần thử lại giãn dần từ vài phút đến vài giờ; sau một số lần cố định, job bị đánh dấu chết.',
  'A provider quota error waits for the next quota window without using up an attempt.':
    'Lỗi hết quota của nhà cung cấp thì chờ kỳ quota tiếp theo, không tính là một lần thử.',
  'Every attempt sends the same email idempotency key, so a worker that crashes after sending cannot mail twice.':
    'Mọi lần thử đều gửi cùng một khoá idempotency cho email, nên worker có sập ngay sau khi gửi cũng không gửi hai lần.',
  'Claiming jobs from a Postgres queue (simplified)':
    'Nhận job từ hàng đợi Postgres (đã giản lược)',
  'A session, end to end': 'Một buổi học, từ đầu đến cuối',
  'Each step writes facts, and the next step reads them. Calendar and evidence work runs in background jobs, so a slow Google call does not hold up the person who made the schedule.':
    'Mỗi bước ghi lại sự việc, bước sau đọc chúng. Việc đồng bộ lịch và thu thập bằng chứng chạy trong tác vụ nền, nên Google có chậm cũng không bắt người xếp lịch phải chờ.',
  Schedule: 'Lên lịch',
  'Staff create a class and its sessions; each session stores the policy version in force':
    'Nhân viên tạo lớp và các buổi; mỗi buổi lưu phiên bản chính sách đang áp dụng',
  Calendar: 'Lịch',
  'A queued job creates the calendar event and Meet link; an idempotency key stops duplicates on retry':
    'Một job trong hàng đợi tạo sự kiện lịch và link Meet; khoá idempotency chặn trùng khi thử lại',
  Evidence: 'Bằng chứng',
  'Jobs read Meet presence and recordings on a fixed schedule, then stop':
    'Các job đọc dữ liệu có mặt và bản ghi hình từ Meet theo lịch cố định, rồi dừng',
  Attendance: 'Điểm danh',
  'The mentor marks the roster; the Meet extension fills only marks nobody has set':
    'Mentor điểm danh; tiện ích Meet chỉ điền những ô chưa ai đánh dấu',
  Report: 'Báo cáo',
  'Group classes need full attendance and ratings before the report can be sent':
    'Lớp nhóm phải điểm danh và đánh giá đủ thì mới gửi được báo cáo',
  'Pay and penalties come from the session’s policy version; mentors can appeal':
    'Lương và phạt tính theo phiên bản chính sách của buổi học; mentor có thể khiếu nại',
  'Moving a session when two people edit it': 'Dời một buổi khi hai người cùng sửa',
  'Parents, mentors and staff can all change the same session, sometimes in the same minute, and people click twice. So every change is a command that follows the same steps inside one database transaction.':
    'Phụ huynh, mentor và nhân viên đều có thể sửa cùng một buổi, đôi khi trong cùng một phút, và ai cũng có lúc bấm hai lần. Vì vậy mỗi thay đổi là một lệnh đi qua cùng những bước giống nhau trong một transaction.',
  'Steps of moving a session. The request carries a one-time key. Inside one transaction, the command log checks whether the key was seen, the session row is locked and its version checked, then the old session is cancelled and the new one created, and a trigger adds a row to the calendar queue. A key seen before gets the first answer again. A changed version gets a conflict. After the commit, a worker updates Google Calendar.':
    'Các bước dời một buổi học. Request mang một khoá dùng một lần. Trong cùng một transaction, sổ lệnh kiểm tra khoá đã gặp chưa, dòng buổi học được khoá và so phiên bản, rồi buổi cũ bị huỷ, buổi mới được tạo và một trigger thêm dòng vào hàng đợi lịch. Khoá đã gặp thì nhận lại câu trả lời đầu tiên. Phiên bản đã đổi thì báo xung đột. Sau khi commit, worker cập nhật Google Calendar.',
  'Everything in the green frame is saved together, or not at all.':
    'Mọi thứ trong khung xanh được lưu cùng nhau, hoặc không lưu gì cả.',
  'one transaction': 'một transaction',
  'Move request': 'Yêu cầu dời buổi',
  'with a one-time key': 'kèm khoá dùng một lần',
  'Command log': 'Sổ lệnh',
  'seen this key before?': 'đã gặp khoá này chưa?',
  'Lock the session': 'Khoá buổi học',
  'is the version the same?': 'phiên bản còn như cũ?',
  'Save the change': 'Lưu thay đổi',
  'cancel old, create new': 'huỷ buổi cũ, tạo buổi mới',
  'Calendar queue': 'Hàng đợi lịch',
  'row added by a trigger': 'trigger thêm một dòng',
  'Same answer again': 'Trả lại kết quả cũ',
  'nothing happens twice': 'không làm hai lần',
  Conflict: 'Xung đột',
  'reload and decide again': 'tải lại rồi quyết định',
  'updates Google Calendar': 'cập nhật Google Calendar',
  seen: 'đã gặp',
  changed: 'đã đổi',
  'after commit': 'sau commit',
  'The key stops a double click from creating two sessions. The version stops one person from silently overwriting another.':
    'Khoá dùng một lần chặn việc bấm đúp tạo ra hai buổi. Phiên bản chặn việc người này lặng lẽ ghi đè người kia.',
  'Checking for a free slot first is not enough, because two requests can both see it free. A database constraint refuses two overlapping sessions for one mentor.':
    'Kiểm tra giờ trống trước là chưa đủ, vì hai request có thể cùng thấy giờ đó trống. Một ràng buộc trong database từ chối hai buổi chồng giờ của cùng một mentor.',
  'The calendar row is written with the session, so a change can never be saved and its calendar update forgotten. Google shows it a little later.':
    'Dòng việc cho lịch được ghi cùng với buổi học, nên không thể có chuyện đã lưu thay đổi mà quên cập nhật lịch. Google hiển thị trễ hơn một chút.',
  'One booking, two systems': 'Một lần đặt, hai hệ thống',
  'A trial session between a mentor and a family lives in both platforms, and no transaction can cover both. The booking therefore goes step by step, and each way it can stop has a defined result.':
    'Buổi gặp thử giữa mentor và gia đình nằm ở cả hai nền tảng, và không transaction nào bao trùm được cả hai. Vì vậy việc đặt lịch đi từng bước, và mỗi cách nó có thể dừng lại đều có kết quả định trước.',
  'Booking across two systems. The mentor platform first holds the slot, then asks the core service to confirm. If core accepts, the Meet room is created and its link sent to core. If core refuses, the hold is released. If core does not answer, the hold stays and the same request can be sent again with the same key.':
    'Đặt lịch qua hai hệ thống. Nền tảng mentor giữ chỗ trước, rồi hỏi service lõi để xác nhận. Nếu lõi đồng ý, phòng Meet được tạo và link được gửi sang lõi. Nếu lõi từ chối, chỗ giữ được nhả. Nếu lõi không trả lời, chỗ vẫn được giữ và có thể gửi lại cùng yêu cầu với cùng khoá.',
  'A refusal and a silence are handled differently: after a silence, core may have saved the booking.':
    'Bị từ chối và không trả lời được xử lý khác nhau: khi không trả lời, có thể lõi đã lưu lịch rồi.',
  'Hold the slot': 'Giữ chỗ',
  'the mentor is blocked at that time': 'mentor bị khoá ở giờ đó',
  'Confirm the booking': 'Xác nhận lịch đặt',
  'core service': 'service lõi',
  'Create the Meet room': 'Tạo phòng Meet',
  'then send its link to core': 'rồi gửi link sang lõi',
  'Release the slot': 'Nhả chỗ',
  'the time is free again': 'giờ đó trống trở lại',
  'Keep the hold': 'Vẫn giữ chỗ',
  'retry continues where it stopped': 'gửi lại thì làm tiếp từ chỗ dừng',
  'confirm?': 'xác nhận?',
  accepted: 'đồng ý',
  refused: 'từ chối',
  'no answer': 'không trả lời',
  'same key': 'cùng khoá',
  'The hold comes first, so nobody else can take the mentor while core is deciding.':
    'Giữ chỗ trước, nên không ai lấy mất mentor trong lúc lõi đang quyết định.',
  'Undoing a finished step because a later one failed is a compensating action, the idea behind the saga pattern.':
    'Hoàn tác một bước đã xong vì bước sau thất bại gọi là hành động bù trừ, ý tưởng đằng sau mẫu saga.',
  'The mentor lifecycle': 'Vòng đời của mentor',
  'The mentor lifecycle has 14 states in use and 39 allowed transitions. One function performs every move: it updates the mentor, writes a transition and an event in one transaction, needs a reason, and never lets an AI recommendation change a state on its own. I added the rule that limits where each onboarding state can be entered from.':
    'Vòng đời mentor có 14 trạng thái đang dùng và 39 bước chuyển được phép. Một hàm duy nhất thực hiện mọi bước chuyển: cập nhật mentor, ghi bước chuyển và sự kiện trong cùng một transaction, bắt buộc có lý do, và không bao giờ để đề xuất của AI tự đổi trạng thái. Tôi thêm luật giới hạn mỗi trạng thái onboarding được vào từ đâu.',
  'About 60% of transitions happen without staff action, and the median applicant is ready to teach about 10 days after applying.':
    'Khoảng 60% bước chuyển diễn ra không cần nhân viên, và một ứng viên ở mức trung vị sẵn sàng dạy sau khoảng 10 ngày kể từ khi nộp đơn.',
  'Becoming active also has to create the mentor in the learning system, a separate service. That job is written in the same transaction as the state change, so it cannot be forgotten. Network errors are retried; bad data stops at once and alerts staff, because retrying would not help.':
    'Khi được kích hoạt, mentor còn phải được tạo bên hệ thống học tập, một service riêng. Job này được ghi trong cùng transaction với việc đổi trạng thái, nên không thể bị quên. Lỗi mạng thì thử lại; dữ liệu sai thì dừng ngay và báo nhân viên, vì thử lại cũng vô ích.',
  'The mentor lifecycle, simplified. Apply, then an AI interview, group training with a test, and a mock lesson; then contract, profile, launch and active. Any step before active can end in rejected or withdrawn, with a 30-day pool for re-applying. An active mentor can move to and from paused, on leave, restricted or suspended.':
    'Vòng đời mentor, đã giản lược. Nộp đơn, rồi phỏng vấn với AI, đào tạo nhóm kèm bài kiểm tra và dạy thử; sau đó là hợp đồng, hồ sơ, bắt đầu và đang dạy. Trước khi đang dạy, bước nào cũng có thể kết thúc ở bị loại hoặc tự rút, với danh sách chờ 30 ngày để nộp lại. Mentor đang dạy có thể chuyển qua lại với tạm dừng, nghỉ phép, bị hạn chế hoặc đình chỉ.',
  'Simplified: the real lifecycle has more states between these steps.':
    'Đã giản lược: vòng đời thật có thêm trạng thái giữa các bước này.',
  Apply: 'Nộp đơn',
  'form, CV, intro video': 'form, CV, video giới thiệu',
  'AI interview': 'Phỏng vấn AI',
  'about 10 minutes': 'khoảng 10 phút',
  'Training + test': 'Đào tạo + kiểm tra',
  'group session on Meet': 'buổi nhóm trên Meet',
  'Mock lesson': 'Dạy thử',
  '45-minute trial': 'buổi thử 45 phút',
  Contract: 'Hợp đồng',
  'contract and ID': 'hợp đồng và giấy tờ',
  Profile: 'Hồ sơ',
  'payment, profile, hours': 'thanh toán, hồ sơ, giờ dạy',
  Launch: 'Bắt đầu',
  'staff sign-off': 'nhân viên duyệt',
  Active: 'Đang dạy',
  teaching: 'nhận lớp',
  'Paused · on leave': 'Tạm dừng · nghỉ phép',
  'restricted, suspended': 'hạn chế, đình chỉ',
  'Rejected or withdrawn': 'Bị loại hoặc tự rút',
  '30-day pool, then re-apply': 'chờ 30 ngày rồi nộp lại',
  'from any earlier step': 'từ mọi bước trước đó',
  'Rules stored as data': 'Luật lưu dưới dạng dữ liệu',
  'Data flow of mentor pay. The session with its policy version, the attendance from the roster and Meet evidence, and versioned violations feed the pay rules, one module per program. The rules produce pay lines in integer minor units with a currency. The mentor sees each line on the earnings page and can appeal one; staff review the appeal and adjust the pay lines.':
    'Luồng dữ liệu của lương mentor. Buổi học kèm phiên bản chính sách, điểm danh từ danh sách lớp và bằng chứng Meet, cùng các vi phạm có phiên bản, đi vào luật lương, mỗi chương trình một module. Luật tạo ra các dòng lương tính bằng số nguyên theo đơn vị tiền nhỏ nhất kèm loại tiền. Mentor thấy từng dòng trên trang thu nhập và có thể khiếu nại; nhân viên xem xét rồi điều chỉnh dòng lương.',
  'Green: the rule modules. Every input is a stored fact, so pay can be recomputed and explained.':
    'Màu xanh: các module luật. Mọi đầu vào đều là sự việc đã lưu, nên lương có thể tính lại và giải thích được.',
  Session: 'Buổi học',
  'keeps its policy version': 'giữ phiên bản chính sách',
  'roster + Meet evidence': 'danh sách + bằng chứng Meet',
  Violations: 'Vi phạm',
  'versioned types': 'loại có phiên bản',
  'Pay rules': 'Luật lương',
  'one module per program': 'mỗi chương trình một module',
  'Pay lines': 'Dòng lương',
  'integer minor units + currency': 'số nguyên + loại tiền',
  'Earnings page': 'Trang thu nhập',
  'the mentor sees each line': 'mentor thấy từng dòng',
  Appeal: 'Khiếu nại',
  'the mentor disputes a line': 'mentor không đồng ý một dòng',
  'Staff review': 'Nhân viên xem xét',
  'decide, then confirm': 'quyết định rồi xác nhận',
  adjusts: 'điều chỉnh',
  'Program policies have effective date ranges, and the database rejects overlapping ranges. A session keeps the policy version it was scheduled under, so a new pay rule never changes old pay.':
    'Chính sách của chương trình có khoảng ngày hiệu lực, và database từ chối các khoảng chồng nhau. Buổi học giữ phiên bản chính sách tại lúc xếp lịch, nên luật lương mới không bao giờ làm đổi lương cũ.',
  'Penalties are violation types with their own versions, and money is stored as integer minor units with a currency code.':
    'Tiền phạt là các loại vi phạm có phiên bản riêng, còn tiền được lưu bằng số nguyên theo đơn vị nhỏ nhất kèm mã tiền tệ.',
  'Permissions are named resource.action with a risk level, and roles are only sets of permissions, so access changes need no deploy. A staff route not bound to a permission returns 403, and role changes are written to an audit log.':
    'Quyền được đặt tên theo dạng resource.action kèm mức rủi ro, còn vai trò chỉ là tập hợp quyền, nên đổi quyền không cần deploy. Route của nhân viên chưa gắn quyền thì trả về 403, và mọi thay đổi vai trò được ghi vào nhật ký.',
  'How one 1:1 session becomes an amount': 'Một buổi 1:1 ra số tiền thế nào',
  'A mentor who disagrees with a number needs to see which rule produced it. So the pay module asks its questions in a fixed order, stops at the first yes, and keeps the reason next to the amount.':
    'Mentor không đồng ý với một con số thì cần thấy luật nào tạo ra nó. Vì vậy module lương hỏi theo một thứ tự cố định, dừng ở câu “có” đầu tiên, và ghi lý do cạnh số tiền.',
  'Order of the pay questions for a 1:1 session. If an appeal was decided, the decided amount is paid with no deductions. If the session was cancelled, nothing is paid. If the mentor missed it, nothing is paid. If the student did not come, the no-show rate is paid. If it was taught, with proof and a report on time, the full rate is paid; otherwise nothing. The last four results then lose any deductions, which are capped per session.':
    'Thứ tự các câu hỏi tính lương cho một buổi 1:1. Khiếu nại đã có kết quả thì trả đúng số đã quyết, không trừ phạt. Buổi bị huỷ thì không trả. Mentor bỏ buổi thì không trả. Học sinh không vào thì trả mức học sinh vắng. Có dạy, đủ bằng chứng và báo cáo đúng hạn thì trả đủ mức; nếu không thì không trả. Bốn kết quả sau còn bị trừ phạt nếu có, với trần cho mỗi buổi.',
  'Simplified. Right means yes, down means no. The rates come from the policy version of the session.':
    'Đã giản lược. Sang phải là có, đi xuống là không. Mức tiền lấy từ phiên bản chính sách của buổi học.',
  'Appeal already decided?': 'Đã có kết quả khiếu nại?',
  'Decided amount': 'Số tiền đã quyết',
  'no deductions': 'không trừ phạt',
  'Session cancelled?': 'Buổi bị huỷ?',
  Nothing: 'Không trả',
  'Mentor missed it?': 'Mentor bỏ buổi?',
  'Student did not come?': 'Học sinh không vào?',
  'No-show rate': 'Mức học sinh vắng',
  'Taught, with proof and report?': 'Có dạy, đủ bằng chứng, báo cáo?',
  'Full rate': 'Đủ mức',
  'for the mentor’s level': 'theo bậc của mentor',
  'until the proof is there': 'cho đến khi có bằng chứng',
  Deductions: 'Trừ phạt',
  'late, missed,\nno report;\ncapped per session':
    'vào muộn, bỏ buổi,\nthiếu báo cáo;\ncó trần mỗi buổi',
  yes: 'có',
  no: 'không',
  'The calculation is a pure function: facts and policy go in, an amount and its reasons come out. The pay sheet and the appeals use the same one.':
    'Phép tính là một hàm thuần: đưa vào sự việc và chính sách, nhận về số tiền kèm lý do. Bảng lương và khiếu nại dùng chung một hàm.',
  'A decided appeal comes first, so a later recalculation cannot change what a person has already settled.':
    'Khiếu nại đã quyết đứng đầu, nên lần tính lại sau đó không thể đổi điều con người đã chốt.',
  'Built to grow': 'Thiết kế để lớn lên',
  'New program: rows that set capacity, duration, schedule rules and pay, not a code branch.':
    'Chương trình mới: thêm các dòng dữ liệu về sức chứa, thời lượng, luật xếp lịch và lương, không thêm nhánh code.',
  'New pay rule or penalty: a new policy version or violation type; old sessions keep their old rules.':
    'Luật lương hoặc mức phạt mới: thêm phiên bản chính sách hoặc loại vi phạm; buổi cũ giữ luật cũ.',
  'New market: market rows with their own prices and pay.':
    'Thị trường mới: thêm dòng dữ liệu thị trường với giá và lương riêng.',
  'New background job: a queue table and the same claim pattern, behind its own flag.':
    'Tác vụ nền mới: một bảng hàng đợi và cùng khuôn nhận job, đặt sau một cờ riêng.',
  'New notice kind: a mapping from lifecycle events to jobs, plus a template.':
    'Loại thông báo mới: ánh xạ từ sự kiện vòng đời sang job, thêm một mẫu nội dung.',
  'New consumer service: an OpenAPI contract and an authenticated client, never a database credential.':
    'Service mới muốn dùng dữ liệu: một hợp đồng OpenAPI và client có xác thực, không bao giờ là thông tin đăng nhập database.',
  'New staff permission or role: a catalog entry and a route binding.':
    'Quyền hoặc vai trò mới: một mục trong danh mục và gắn vào route.',
  'New language for the mentor portal: one more locale folder next to Vietnamese and English.':
    'Ngôn ngữ mới cho cổng mentor: thêm một thư mục ngôn ngữ cạnh tiếng Việt và tiếng Anh.',
  'Changing it safely': 'Thay đổi một cách an toàn',
  'Every change that touches data gets a written impact note: who writes and reads the tables, the flags, the rollout and the rollback. CI rejects a data-sensitive change without one. I wrote about 50 of them.':
    'Mọi thay đổi đụng tới dữ liệu đều có ghi chú ảnh hưởng: ai ghi và đọc các bảng, cờ nào, triển khai và quay lui ra sao. CI từ chối thay đổi nhạy cảm về dữ liệu mà thiếu ghi chú. Tôi đã viết khoảng 50 bản.',
  'Risky behaviour ships behind a flag that is off by default, and fake side effects are refused in production.':
    'Hành vi rủi ro nằm sau cờ mặc định tắt, và các tác dụng phụ giả bị từ chối ở production.',
  'Cross-repo features roll out in order. For schedule-change notices I added the endpoint and its contract in the core service, a gateway route, then the caller behind a flag. If the core service fails or is slow, the schedule change still goes through and the error is logged.':
    'Tính năng trải trên nhiều repo được triển khai theo thứ tự. Với thông báo đổi lịch, tôi thêm endpoint và hợp đồng của nó ở service lõi, một route ở gateway, rồi mới tới bên gọi nằm sau cờ. Nếu service lõi lỗi hoặc chậm, thay đổi lịch vẫn đi qua và lỗi được ghi lại.',
  'Tests in layers: pure-function unit tests, integration tests against a real Postgres, tests named after requirement documents, and Playwright end-to-end tests.':
    'Test theo lớp: unit test cho hàm thuần, test tích hợp với Postgres thật, test đặt tên theo tài liệu yêu cầu, và test end-to-end bằng Playwright.',
  'Schema changes are additive. Old columns stay until a later cleanup migration, and fixes go forward rather than down.':
    'Thay đổi schema chỉ thêm vào. Cột cũ ở lại đến khi có migration dọn dẹp, và sửa lỗi bằng cách đi tới chứ không quay lui.',
  'Pay is calculated when it is read, not stored as a final number':
    'Lương được tính lúc đọc, không lưu thành con số cuối',
  'Attendance evidence can arrive hours after the session, and appeals later still.':
    'Bằng chứng điểm danh có thể đến sau buổi học nhiều giờ, khiếu nại còn muộn hơn.',
  'A late fact corrects the amount by itself, and every number can be traced to its facts':
    'Sự việc đến muộn tự sửa lại số tiền, và con số nào cũng truy được về sự việc của nó',
  'A past month can still change after someone has looked at it, unless it was settled by an appeal':
    'Một tháng đã xem vẫn có thể đổi số, trừ buổi đã chốt qua khiếu nại',
  'Job queues in Postgres instead of Redis or a broker':
    'Hàng đợi trong Postgres thay cho Redis hoặc broker',
  'The jobs come from rows in the same database, and the team runs a small set of managed services.':
    'Job sinh ra từ các dòng trong cùng database, và team chỉ vận hành ít dịch vụ.',
  'A job is created in the same transaction as the fact behind it, and anyone can inspect a queue with SQL':
    'Job được tạo trong cùng transaction với sự việc đằng sau nó, và ai cũng xem được hàng đợi bằng SQL',
  'The worker polls, so work starts seconds to a minute late, and throughput is bounded by the database':
    'Worker phải hỏi định kỳ nên việc bắt đầu trễ từ vài giây đến một phút, và thông lượng bị giới hạn bởi database',
  'Notices read the event log instead of hooking every writer':
    'Thông báo đọc nhật ký sự kiện thay vì móc vào từng nơi ghi',
  'Schedules change from several apps and scripts; changing all of them was risky.':
    'Lịch thay đổi từ nhiều app và script; sửa tất cả thì rủi ro.',
  'Every entry point is covered without touching it':
    'Mọi điểm vào đều được bao phủ mà không phải đụng tới',
  'Notices arrive a few minutes late, and the re-read window only works because of dedupe keys':
    'Thông báo đến trễ vài phút, và khoảng đọc lại chỉ hoạt động được nhờ khoá chống trùng',
  'A separate migrator that alone can change the schema':
    'Một migrator riêng, nơi duy nhất được đổi schema',
  'Running services should not be able to change the schema, and services deploy in no fixed order.':
    'Service đang chạy không nên đổi được schema, và các service deploy không theo thứ tự cố định.',
  'Least privilege, and services can deploy in any order because they wait for the migration they need':
    'Quyền tối thiểu, và service deploy theo thứ tự nào cũng được vì chúng chờ migration mình cần',
  'One more service, and deploys can wait while migrations run':
    'Thêm một service, và deploy có thể phải chờ khi migration đang chạy',
  'HTTP contracts between services instead of shared SQL':
    'Hợp đồng HTTP giữa các service thay cho dùng chung SQL',
  'A database credential lets a service skip the owner’s authorization, transactions and audit.':
    'Có thông tin đăng nhập database, một service có thể bỏ qua phân quyền, transaction và ghi vết của bên sở hữu.',
  'Each schema can change behind its contract, and a CI script reports code that crosses the boundary':
    'Mỗi schema có thể thay đổi sau hợp đồng của nó, và một script trong CI báo những đoạn code vượt ranh giới',
  'More latency and more failure cases to handle; a few direct reads and writes still remain':
    'Độ trễ cao hơn và nhiều trường hợp lỗi phải xử lý hơn; vẫn còn vài chỗ đọc và ghi thẳng',
  Status: 'Hiện trạng',
  'In production: the applicant funnel, the mentor portal, staff tools, the LMS API and the worker. Recent changes ship behind flags and roll out one by one.':
    'Đang chạy thật: luồng ứng viên, cổng mentor, công cụ cho nhân viên, API LMS và worker. Các thay đổi gần đây nằm sau cờ và được bật dần.',
  'The data model is mid-migration: programs move to the new model one at a time, with a full payroll cycle of old and new calculations side by side before each switch. At launch, 11 of 45 mentors said the portal matched their pay; making pay explainable is the goal of that work.':
    'Mô hình dữ liệu đang chuyển đổi dở: các chương trình sang mô hình mới lần lượt, và trước mỗi lần chuyển có trọn một kỳ lương tính song song cả cách cũ lẫn mới. Lúc ra mắt, 11 trên 45 mentor nói cổng hiển thị đúng lương của họ; làm cho lương giải thích được là mục tiêu của phần việc này.',
  'A browser game about building a small seaside town: click to stack houses, and roofs, doors, bridges and supports arrange themselves.':
    'Game trên trình duyệt về xây một thị trấn nhỏ ven biển: bấm để xếp nhà, còn mái, cửa, cầu và cột chống tự sắp xếp theo.',
  Solo: 'Một mình',
  'Inspired by Townscaper, on the same kind of organic, curving grid.':
    'Lấy cảm hứng từ Townscaper, cùng kiểu lưới cong tự nhiên.',
  'A full day every ten minutes, with rainbows, storms, northern lights and a train you can ride.':
    'Mười phút là trọn một ngày đêm, có cầu vồng, giông, cực quang và một đoàn tàu lên ngồi được.',
  'The soundscape is made in code, and one link carries the whole town.':
    'Âm thanh được tạo bằng code, và một link mang theo cả thị trấn.',
  Play: 'Chơi',
  Source: 'Mã nguồn',
  'Two views of a colourful town standing in the sea: at sunrise with a train alongside, and at night with lit windows under the Milky Way.':
    'Hai góc nhìn một thị trấn nhiều màu đứng giữa biển: lúc bình minh có đoàn tàu bên cạnh, và ban đêm sáng đèn dưới dải Ngân Hà.',
  'A colourful town builds itself in the sea, house by house. A train passes at sunset, then the windows light up under the Milky Way.':
    'Một thị trấn nhiều màu tự mọc lên giữa biển, từng ngôi nhà một. Đoàn tàu chạy qua lúc hoàng hôn, rồi các ô cửa sáng đèn dưới dải Ngân Hà.',
  'my-agent: skills for Claude Code': 'my-agent: skill cho Claude Code',
  'Agent skills and subagents that analyse a codebase, plan a task and check what a change affects, with evidence.':
    'Bộ skill và subagent phân tích codebase, lập kế hoạch cho task và kiểm tra một thay đổi ảnh hưởng tới đâu, có bằng chứng.',
  'Six commands, from tracing one flow to finding what a change affects beyond its diff.':
    'Sáu lệnh, từ dò một luồng đến tìm những gì thay đổi ảnh hưởng ngoài diff.',
  'A script checks that every file:line citation really exists in the repo.':
    'Một script kiểm tra mọi trích dẫn file:dòng có thật trong repo.',
  'Reviewer subagents check each result in their own context.':
    'Các subagent soát từng kết quả trong context riêng.',
  'Part of a report in Vietnamese: numbered steps, each with the file and lines it comes from, next to a diagram of how the parts of the app exchange data.':
    'Một phần báo cáo: các bước đánh số, mỗi bước ghi rõ file và dòng code, bên cạnh là sơ đồ các phần của ứng dụng trao đổi dữ liệu.',
  'From a real flow-analyst report on Fantasy World, laid out for this page. The skills write in Vietnamese.':
    'Trích từ báo cáo thật do flow-analyst viết về Fantasy World, được dàn lại cho trang này.',
  'my-agent is my own set of skills and subagents for Claude Code. Each command does one job I kept explaining to the AI by hand: trace how a flow runs, analyse a task, split it into phases, find what a change could break. It is installed once and works in every repo.':
    'my-agent là bộ skill và subagent của riêng tôi cho Claude Code. Mỗi lệnh làm một việc mà trước đây tôi cứ phải giải thích lại cho AI: dò một luồng chạy thế nào, phân tích task, chia task thành pha, tìm xem thay đổi có thể làm hỏng gì. Cài một lần, dùng được ở mọi repo.',
  'commands, each for one kind of work': 'lệnh, mỗi lệnh cho một loại việc',
  'subagents behind them, 5 of which only review': 'subagent phía sau, 5 trong số đó chỉ soát lỗi',
  'automated tests for the scripts and the installer': 'test tự động cho script và bộ cài',
  'phases in a plan, each about one pull request':
    'pha trong một kế hoạch, mỗi pha khoảng một pull request',
  'Why I built it': 'Vì sao tôi làm',
  'Every session with a coding agent used to start with writing the prompt again, and the result depended on what I remembered to ask for that day. I wanted the good instructions to stay: written once, kept in a repo, and improved whenever they fail.':
    'Trước đây mỗi phiên làm việc với AI viết code đều bắt đầu bằng việc viết lại prompt, và kết quả tuỳ hôm đó tôi nhớ dặn những gì. Tôi muốn giữ lại những lời dặn tốt: viết một lần, để trong repo, và sửa cho tốt hơn mỗi khi chúng sai.',
  'So each skill has one narrow job. A large task goes through three of them in order. flow-analyst stands apart: I use it whenever I need to understand code, with or without a task.':
    'Vì vậy mỗi skill chỉ có một việc hẹp. Một task lớn đi qua ba skill theo thứ tự. flow-analyst đứng riêng: tôi dùng nó bất cứ khi nào cần hiểu code, có task hay không.',
  'flow-analyst explains how the code runs. For a task, code-analyst writes a report, code-planner turns it into phases, each phase is coded, and impact-analyst checks it before the merge.':
    'flow-analyst giải thích code đang chạy thế nào. Với một task, code-analyst viết báo cáo, code-planner chia thành pha, code từng pha, rồi impact-analyst kiểm tra trước khi merge.',
  'which approach?': 'nên làm cách nào?',
  'in what order?': 'theo thứ tự nào?',
  'Code one phase': 'Code một pha',
  'one pull request': 'một pull request',
  'what could break?': 'có thể hỏng gì?',
  'how does it run today?': 'đang chạy thế nào?',
  'reuses its traces': 'dùng lại trace',
  'flow-analyst: how does this run today?': 'flow-analyst: luồng này đang chạy thế nào?',
  'Why: when I wrote system documents with an AI, I kept sending back the same questions. Is this call synchronous? Where is the data stored? What happens when it fails? Who reads it later? “A calls B” answers none of them.':
    'Vì sao: khi viết tài liệu hệ thống cùng AI, tôi cứ phải hỏi lại những câu giống nhau. Lời gọi này đồng bộ không? Dữ liệu lưu ở đâu? Lỗi thì sao? Ai đọc lại sau đó? “A gọi B” không trả lời được câu nào.',
  'What it does: it starts from one entry point, such as a route, a job or a webhook, and follows the data step by step. Every step has to answer the same eight questions, and every arrow has to name its mechanism: an HTTP call, a queue, a table used as a queue, a cron job.':
    'Nó làm gì: bắt đầu từ một điểm vào như route, job hay webhook, rồi đi theo dữ liệu từng bước. Bước nào cũng phải trả lời cùng tám câu hỏi, và mũi tên nào cũng phải ghi rõ cơ chế: gọi HTTP, hàng đợi, bảng dùng làm hàng đợi, cron job.',
  'It calls known problems by their names, such as race condition, dual write or eventual consistency, and points at the code that causes them.':
    'Nó gọi đúng tên các vấn đề đã biết, như race condition, dual write hay eventual consistency, và chỉ ra đoạn code gây ra.',
  'It describes and never proposes a fix, so the document stays a picture of what is there.':
    'Nó chỉ mô tả, không bao giờ đề xuất sửa, nên tài liệu luôn là bức tranh của hiện trạng.',
  '/flow-analyst how an order is created from the API\n→ .analysis/traces/<name>.md   diagrams, steps, failures, risks, evidence':
    '/flow-analyst luồng tạo đơn hàng từ API\n→ .analysis/traces/<tên>.md   sơ đồ, các bước, khi lỗi, rủi ro, bằng chứng',
  'code-analyst: where do I start with this task?': 'code-analyst: bắt đầu task này từ đâu?',
  'Why: tasks often arrive as one vague sentence. An agent that starts coding from that guesses, misses a caller in another folder, or asks ten questions the code could have answered.':
    'Vì sao: task thường đến dưới dạng một câu mơ hồ. Agent lao vào code ngay sẽ đoán, sót một nơi gọi ở thư mục khác, hoặc hỏi mười câu mà code đã trả lời sẵn.',
  'What it does: it traces the part of the system the task touches, then writes a report with the current flow, the options and the one it recommends. It asks me only when the code cannot answer and the answer matters to the solution.':
    'Nó làm gì: dò phần hệ thống mà task chạm tới, rồi viết báo cáo gồm luồng hiện tại, các phương án và phương án nó đề xuất. Nó chỉ hỏi tôi khi code không trả lời được và câu trả lời ảnh hưởng tới giải pháp.',
  'Three depths: a small fix gets a quick read, while money, permissions or data migrations get a full trace and an independent review.':
    'Ba mức sâu: sửa nhỏ thì đọc nhanh, còn tiền, quyền hay chuyển đổi dữ liệu thì dò đầy đủ và có agent độc lập soát lại.',
  'The reading is done by a subagent, code-recon. It is told the goal but not the solution being considered, so it does not look only for what supports it.':
    'Việc đọc code giao cho subagent code-recon. Nó biết mục tiêu nhưng không biết giải pháp đang cân nhắc, để không chỉ tìm những gì ủng hộ giải pháp đó.',
  'Flows it has read are saved as cards, and a script checks them against the current code before they are used again.':
    'Luồng đã đọc được lưu thành thẻ, và một script so thẻ với code hiện tại trước khi dùng lại.',
  '/code-analyst let customers use two coupons on one order\n→ .analysis/<task>/04-report.md   current flow, options, solution, assumptions':
    '/code-analyst cho khách dùng hai mã giảm giá trong một đơn\n→ .analysis/<task>/04-report.md   luồng hiện tại, phương án, giải pháp, giả định',
  'code-planner: how do I ship it in pieces?': 'code-planner: làm sao ship từng phần?',
  'Why: a good analysis can still turn into one huge pull request, or a plan full of lines like “handle edge cases”. I also want to give each phase to a new session that has read neither the report nor the code.':
    'Vì sao: phân tích tốt vẫn có thể thành một pull request khổng lồ, hoặc một kế hoạch đầy những dòng kiểu “xử lý edge case”. Tôi cũng muốn giao mỗi pha cho một phiên mới, chưa đọc báo cáo lẫn code.',
  'What it does: it turns the report into 3 to 7 phases. Each one can be merged and deployed alone, and has its files, interfaces, tests, check commands and rollback. It stops for my approval at the outline, because an outline is much cheaper to change than a full plan.':
    'Nó làm gì: biến báo cáo thành 3 đến 7 pha. Pha nào cũng merge và deploy riêng được, có danh sách file, interface, test, lệnh kiểm tra và cách quay lui. Nó dừng chờ tôi duyệt dàn ý, vì sửa dàn ý rẻ hơn nhiều so với sửa cả kế hoạch.',
  '/code-planner <task>        outline, then the detailed phases\n/code-planner next <task>   a brief of the next phase, ready to hand over':
    '/code-planner <task>        dàn ý, rồi chi tiết từng pha\n/code-planner next <task>   tóm tắt pha tiếp theo để bàn giao',
  'impact-analyst: what could this change break?':
    'impact-analyst: thay đổi này có thể làm hỏng gì?',
  'Why: a review of the diff looks at the lines that changed. The expensive bugs are often in what did not change: a row saved in the old format, a job still in the queue, an app version already installed, another repo reading a renamed field.':
    'Vì sao: review diff chỉ nhìn những dòng đã đổi. Lỗi đắt giá thường nằm ở thứ không đổi: một dòng dữ liệu lưu theo dạng cũ, một job còn trong hàng đợi, một bản app đã cài, một repo khác đang đọc trường vừa bị đổi tên.',
  'What it does: it starts from a pull request, a branch or uncommitted work and follows each changed behaviour to whatever depends on it, including neighbouring repos.':
    'Nó làm gì: bắt đầu từ một pull request, một nhánh hoặc phần chưa commit, rồi lần theo từng hành vi bị đổi tới mọi thứ phụ thuộc vào nó, kể cả ở các repo bên cạnh.',
  'A finding needs a path through the code that ends in a wrong result. If the code already prevents it, it is dropped.':
    'Mỗi phát hiện phải có đường chạy trong code dẫn tới kết quả sai. Nếu code đã chặn sẵn thì bỏ.',
  'The document must list what was not checked, so that “no problem found” is not read as “safe”.':
    'Tài liệu bắt buộc liệt kê những gì chưa kiểm tra, để “không thấy lỗi” không bị hiểu thành “an toàn”.',
  '/impact-analyst 812\n→ .analysis/impacts/<name>.md   blocks the merge, needs checking, not checked':
    '/impact-analyst 812\n→ .analysis/impacts/<tên>.md   chặn merge, cần xác nhận, chưa kiểm tra',
  'draw-mermaid: why is this diagram so tangled?': 'draw-mermaid: sao sơ đồ này rối thế?',
  'Why: on GitHub a diagram is only its Mermaid code, and larger ones often come out with links crossing everywhere. Moving boxes by hand is not possible there.':
    'Vì sao: trên GitHub, sơ đồ chỉ là đoạn code Mermaid, và sơ đồ lớn thường ra với đường nối cắt nhau khắp nơi. Ở đó không thể kéo ô bằng tay.',
  'What it does: the layout depends partly on the order of the lines, so a script tries different orders, counts the crossing links and keeps the best one. It refuses any order that changes what the diagram says.':
    'Nó làm gì: bố cục phụ thuộc một phần vào thứ tự các dòng, nên một script thử nhiều thứ tự, đếm số đường cắt nhau và giữ cách tốt nhất. Nó từ chối mọi thứ tự làm đổi nội dung sơ đồ.',
  'I also build a Mermaid editor for the browser, where you can draw by dragging shapes. Today the two are separate tools with separate code; the plan is to connect them.':
    'Tôi cũng đang làm một trình soạn Mermaid trên web, vẽ được bằng cách kéo thả hình. Hiện hai công cụ này độc lập, code riêng; tôi dự định nối chúng lại với nhau.',
  'The same diagram of users, groups and policies before and after. Before, the links between groups and users cross each other; after, none do.':
    'Cùng một sơ đồ về người dùng, nhóm và policy, trước và sau. Trước đó, các đường nối giữa nhóm và người dùng cắt nhau; sau đó thì không còn.',
  'One diagram before and after the script. Only the order of the lines changed.':
    'Một sơ đồ trước và sau khi chạy script. Chỉ thứ tự các dòng thay đổi.',
  'Open the Mermaid editor': 'Mở trình soạn Mermaid',
  'translate-vi: who is speaking to whom?': 'translate-vi: ai đang nói với ai?',
  'Why: Vietnamese has no neutral “I” and “you”. The words depend on who is speaking to whom, and once a book is half translated they are hard to change.':
    'Vì sao: tiếng Việt không có “I” và “you” trung tính. Từ xưng hô tuỳ vào ai đang nói với ai, và khi đã dịch nửa cuốn sách thì rất khó đổi.',
  'What it does: it translates stories and books from English. It first writes a guide to the characters, how they address each other and the terms, and waits for my approval. Then it translates piece by piece, with a script that checks for missing passages and a separate agent that edits.':
    'Nó làm gì: dịch truyện và sách từ tiếng Anh. Trước hết nó viết sổ tay về nhân vật, cách xưng hô và thuật ngữ, rồi chờ tôi duyệt. Sau đó nó dịch từng đoạn, có script kiểm tra đoạn bị sót và một agent riêng biên tập.',
  'The agents that check the work': 'Các agent soát lỗi',
  'Why: whoever writes a document does not see its gaps, and that is true of a model too. Reports, plans, traces, impact documents and translations each have their own reviewer, a subagent that starts with a fresh context. It runs when the work is new or risky, not on every small task.':
    'Vì sao: người viết không thấy chỗ hở trong tài liệu của mình, và model cũng vậy. Báo cáo, kế hoạch, trace, tài liệu ảnh hưởng và bản dịch đều có agent soát riêng, là subagent bắt đầu với context mới. Nó chạy khi việc mới hoặc rủi ro, không chạy cho mọi task nhỏ.',
  'Some things should not be left to a model at all. A script opens every cited file and looks for the quoted lines near the cited position. If the code has only moved, it finds the new place; if the quote is nowhere in the file, the check fails.':
    'Có những việc không nên giao cho model. Một script mở từng file được trích dẫn và tìm đúng những dòng đó quanh vị trí đã ghi. Nếu code chỉ dời chỗ, nó tìm ra chỗ mới; nếu không thấy đoạn trích ở đâu trong file, nó báo lỗi.',
  'grounding-check/scripts/verify_citations.py (excerpt)':
    'grounding-check/scripts/verify_citations.py (trích)',
  'Several narrow skills instead of one that does everything':
    'Nhiều skill hẹp thay vì một skill làm mọi thứ',
  'Tracing a flow, choosing an approach and judging a change need different rules, and different moments to stop and ask.':
    'Dò luồng, chọn hướng làm và đánh giá một thay đổi cần những luật khác nhau, và dừng lại để hỏi ở những lúc khác nhau.',
  'Each one can be used and improved on its own': 'Mỗi skill có thể dùng và cải thiện riêng',
  'I have to know which one to call, and a large task goes through several':
    'Tôi phải biết nên gọi skill nào, và một task lớn phải đi qua vài skill',
  'It learns from mistakes, but never edits itself': 'Học từ lỗi, nhưng không bao giờ tự sửa mình',
  'When I correct code-analyst, code-planner or translate-vi, it writes a short note. A mistake that keeps coming back becomes a proposed change to the skill.':
    'Khi tôi sửa lỗi cho code-analyst, code-planner hoặc translate-vi, nó ghi lại một ghi chú ngắn. Lỗi lặp lại nhiều lần sẽ thành đề xuất sửa skill.',
  'The same mistake is fixed once for every repo, and I approve each new rule':
    'Một lỗi chỉ cần sửa một lần cho mọi repo, và tôi duyệt từng luật mới',
  'Improving it takes my time, not only the agent’s':
    'Cải thiện nó tốn thời gian của tôi, không chỉ của agent',
  'Open source under the MIT licence, and made for Claude Code. The skills write their results in Vietnamese.':
    'Mã nguồn mở theo giấy phép MIT, làm cho Claude Code. Các skill viết kết quả bằng tiếng Việt.',
  'There is no evaluation suite yet, so I cannot put a number on how much better the results are. The script proves that a quote exists, not that the conclusion drawn from it is right.':
    'Chưa có bộ đánh giá, nên tôi chưa thể nói bằng con số kết quả tốt hơn bao nhiêu. Script chứng minh đoạn trích có thật, không chứng minh kết luận rút ra từ nó là đúng.',
  'A desktop app for browsing and managing the local data of Claude Code and Codex, without sending anything off the machine.':
    'App desktop để xem và quản lý dữ liệu của Claude Code và Codex trên máy, không gửi gì ra ngoài.',
  'Warns before Claude Code auto-deletes a conversation; keep, export or delete many at once.':
    'Cảnh báo trước khi Claude Code tự xoá hội thoại; giữ lại, xuất hoặc xoá nhiều hội thoại cùng lúc.',
  'Shows settings, agents, skills, hooks, MCP servers and permissions; Codex data is read-only.':
    'Xem cài đặt, agent, skill, hook, MCP server và quyền; dữ liệu Codex chỉ đọc.',
  'No network requests; deletes go to the Trash and secrets are masked.':
    'Không gọi mạng; xoá thì vào Thùng rác và thông tin bí mật được che.',
  'The app with sample data: a menu for settings, agents and skills, a list of conversations with a warning that two expire soon, and one conversation open.':
    'Ứng dụng với dữ liệu mẫu: menu cài đặt, agent và skill, danh sách hội thoại kèm cảnh báo hai hội thoại sắp bị xoá, và một hội thoại đang mở.',
  'Claude Code and Codex keep every conversation and setting as files on your machine, in formats made for the tools and not for people. AI Manager makes them readable: find an old conversation, see which hooks and permissions are active, and clean up. The same folders also hold login files and private chats, so most of the design is about what the app must not do.':
    'Claude Code và Codex lưu mọi hội thoại và cài đặt thành file trên máy, theo định dạng dành cho công cụ chứ không dành cho người đọc. AI Manager làm chúng dễ đọc: tìm lại một hội thoại cũ, xem hook và quyền nào đang bật, và dọn dẹp. Chính các thư mục đó cũng chứa file đăng nhập và nội dung chat riêng tư, nên phần lớn thiết kế xoay quanh những gì app không được làm.',
  'function that decides whether a file may be touched':
    'hàm quyết định một file có được chạm tới không',
  'days of warning before a conversation is auto-deleted':
    'ngày cảnh báo trước khi hội thoại bị tự xoá',
  'messages loaded at a time, newest first': 'tin nhắn mỗi lần tải, mới nhất trước',
  'automated tests, all on made-up data': 'test tự động, đều dùng dữ liệu giả',
  'Claude Code deletes a conversation 30 days after it was last written, unless a setting says otherwise. The files are named by ids, so by the time you want an old answer it may be hard to find, or gone.':
    'Claude Code xoá một hội thoại sau 30 ngày kể từ lần ghi cuối, trừ khi cài đặt nói khác. File được đặt tên bằng id, nên đến lúc bạn cần lại một câu trả lời cũ thì có thể rất khó tìm, hoặc đã mất.',
  'Settings are spread over several files too: hooks, permissions, MCP servers, plugins, agents and skills each live in their own place.':
    'Cài đặt cũng nằm rải ở nhiều file: hook, quyền, MCP server, plugin, agent và skill, mỗi thứ một chỗ.',
  'One place decides what may be touched': 'Một nơi quyết định được chạm vào đâu',
  'The app starts with no access and never searches the disk. You choose a folder, and any file outside it needs a separate yes. The interface runs in a sandbox and sends ids, never paths. The main process turns an id into a path, and everything it does to a file in that folder goes through one check.':
    'App bắt đầu với không quyền nào và không bao giờ tự quét ổ đĩa. Bạn chọn thư mục, còn file nào nằm ngoài thì app phải hỏi riêng. Giao diện chạy trong sandbox và chỉ gửi id, không gửi đường dẫn. Tiến trình chính đổi id thành đường dẫn, và mọi thao tác với file trong thư mục đó đều qua một chốt kiểm tra.',
  'Path of a request. The sandboxed interface sends only an id. The main process finds the folder that belongs to it, and one path check decides whether the real path is inside an allowed folder. If so, the local files are read; a path outside, or a login file, is refused. Settings go through a step that masks secrets before they reach the interface.':
    'Đường đi của một yêu cầu. Giao diện chạy trong sandbox chỉ gửi id. Tiến trình chính tìm thư mục ứng với id đó, và một chốt kiểm tra quyết định đường dẫn thật có nằm trong thư mục được phép không. Nếu có, file trên máy được đọc; đường dẫn ở ngoài hoặc file đăng nhập thì bị từ chối. Cài đặt đi qua bước che thông tin bí mật trước khi tới giao diện.',
  'Blue: the one place that decides whether a file may be touched.':
    'Màu xanh dương: nơi duy nhất quyết định một file có được chạm tới hay không.',
  Interface: 'Giao diện',
  'sandboxed, no file access': 'sandbox, không đụng file',
  'Main process': 'Tiến trình chính',
  'finds the folder': 'tìm thư mục',
  'Path check': 'Kiểm đường dẫn',
  'real path allowed?': 'đường dẫn thật hợp lệ?',
  'Local files': 'File trên máy',
  Refused: 'Từ chối',
  'outside, or a login file': 'ở ngoài, hoặc file đăng nhập',
  'Mask secrets': 'Che bí mật',
  'settings only': 'chỉ với cài đặt',
  'what the app shows': 'thứ app hiển thị',
  'The check looks at the real path, so a symbolic link inside an allowed folder cannot lead out of it.':
    'Chốt kiểm tra nhìn vào đường dẫn thật, nên một symbolic link trong thư mục được phép không thể dẫn ra ngoài.',
  'Login files are never read, even inside an allowed folder.':
    'File đăng nhập không bao giờ được đọc, kể cả khi nằm trong thư mục được phép.',
  'Network requests are blocked in the app itself, not only avoided in the code.':
    'Việc gọi mạng bị chặn ngay trong app, chứ không chỉ là code không gọi.',
  'Tokens and passwords in settings are masked before they reach the interface.':
    'Token và mật khẩu trong cài đặt được che trước khi tới giao diện.',
  'src/main/security/paths.ts (excerpt, messages shortened)':
    'src/main/security/paths.ts (trích, đã rút gọn thông báo)',
  'Deleting something you can get back': 'Xoá mà vẫn lấy lại được',
  'A conversation is more than one file: the chat, the chats of its subagents, backups of the files Claude edited, and session data. Deleting only the chat would leave the rest behind.':
    'Một hội thoại không chỉ là một file: có đoạn chat, chat của các subagent, bản sao những file Claude đã sửa, và dữ liệu của phiên. Chỉ xoá đoạn chat thì phần còn lại vẫn nằm đó.',
  'The dialog lists what will go and what will stay. It belongs to the main process, so the interface cannot skip it.':
    'Hộp thoại liệt kê thứ sẽ xoá và thứ giữ lại. Nó thuộc về tiến trình chính, nên giao diện không thể bỏ qua.',
  'Everything goes to the Trash. If that fails, the app reports it and never falls back to deleting for good.':
    'Mọi thứ vào Thùng rác. Nếu không được, app báo lỗi chứ không bao giờ chuyển sang xoá hẳn.',
  'The chat file goes last. If something fails midway, the conversation is still in the list and can be deleted again.':
    'File chat được xoá cuối cùng. Nếu lỗi giữa chừng, hội thoại vẫn còn trong danh sách và xoá lại được.',
  'A conversation written in the last five minutes may still be open, so the dialog warns about it.':
    'Hội thoại vừa được ghi trong năm phút qua có thể đang mở, nên hộp thoại sẽ cảnh báo.',
  'Reading large files without loading them': 'Đọc file lớn mà không nạp hết',
  'The list needs only a title, a project and a date. For a large file it reads the start and the end, and skips the middle.':
    'Danh sách chỉ cần tiêu đề, dự án và ngày. Với file lớn, nó đọc phần đầu và phần cuối, bỏ qua phần giữa.',
  'Results are kept between launches, keyed by modification time and size, so an unchanged file is not read again.':
    'Kết quả được giữ giữa các lần mở app, theo giờ sửa và dung lượng, nên file không đổi thì không đọc lại.',
  'A conversation opens at its newest messages, like a chat, and loads older ones as you scroll up.':
    'Hội thoại mở ra ở tin mới nhất như khung chat, và tải tin cũ hơn khi bạn cuộn lên.',
  'Pages are counted from the start of the file, so they stay correct while a running session is still adding lines.':
    'Trang được đếm từ đầu file, nên vẫn đúng khi một phiên đang chạy còn ghi thêm dòng.',
  'Before a conversation disappears': 'Trước khi một hội thoại biến mất',
  'The app works out the delete date from the last write and the setting in that folder. Three days before, it shows a warning and a filter for the conversations at risk. You can export them to Markdown, or keep them longer.':
    'App tính ngày bị xoá từ lần ghi cuối và cài đặt trong thư mục đó. Trước ba ngày, nó hiện cảnh báo và bộ lọc riêng cho các hội thoại sắp mất. Bạn có thể xuất chúng ra Markdown, hoặc giữ lâu hơn.',
  'If the setting cannot be understood, the app gives no date at all. A wrong date would be worse than none.':
    'Nếu không hiểu được cài đặt, app không đưa ra ngày nào. Ngày sai còn tệ hơn là không có.',
  'Codex data is read-only': 'Dữ liệu Codex chỉ đọc',
  'Codex also keeps its own database, and changing its files from outside could put the two out of step.':
    'Codex còn giữ database riêng, và sửa file từ bên ngoài có thể làm hai bên lệch nhau.',
  'The app cannot damage Codex data': 'App không thể làm hỏng dữ liệu của Codex',
  'No renaming or deleting there, only viewing and exporting':
    'Ở đó không đổi tên hay xoá được, chỉ xem và xuất',
  'Folders are chosen by hand, never found automatically':
    'Thư mục do người dùng chọn, không tự tìm',
  'An app that reads private chats should not look around the disk by itself.':
    'Một app đọc nội dung chat riêng tư thì không nên tự tìm quanh ổ đĩa.',
  'It is always clear what the app can see': 'Luôn rõ app thấy được những gì',
  'One extra step the first time, and you need to know where the folder is':
    'Lần đầu thêm một bước, và phải biết thư mục nằm ở đâu',
  'Renaming adds lines to the file instead of rewriting it':
    'Đổi tên bằng cách thêm dòng, không ghi lại file',
  'Claude Code may be writing to the same file at that moment.':
    'Đúng lúc đó Claude Code có thể đang ghi vào chính file này.',
  'The existing content is never rewritten, so it cannot be lost that way':
    'Nội dung cũ không bị ghi lại, nên không thể mất theo cách đó',
  'Old names stay in the file': 'Các tên cũ vẫn nằm trong file',
  'A personal tool with public source code, in Vietnamese and English. It has only been tested on macOS, and the build is not signed with an Apple Developer certificate, so it has to be built on your own machine.':
    'Công cụ cá nhân có mã nguồn công khai, dùng tiếng Việt và tiếng Anh. Mới chỉ thử trên macOS, và bản build chưa ký bằng chứng chỉ Apple Developer, nên phải tự build trên máy của mình.',
  'Two limits: masking works by patterns, so it cannot catch every secret. And the file formats belong to other tools, so an update there can break the app until it catches up.':
    'Hai giới hạn: việc che thông tin dựa vào mẫu, nên không thể bắt hết mọi bí mật. Và định dạng file là của công cụ khác, nên một bản cập nhật bên đó có thể làm app lỗi cho tới khi được sửa theo.',
  Guardian: 'Người giám hộ',
  'Wallet recovery with private guardians': 'Khôi phục ví với người giám hộ ẩn danh',
  'Master’s thesis: an ERC-4337 smart-contract wallet that guardians can recover without their identities ever appearing on-chain.':
    'Luận văn thạc sĩ: ví smart contract ERC-4337 mà người giám hộ có thể khôi phục, danh tính của họ không bao giờ xuất hiện on-chain.',
  'Solo: research, circuit, contracts, bundler, wallet UI':
    'Một mình: nghiên cứu, mạch, contract, bundler, giao diện ví',
  'Only hashes of the guardians are stored; each one approves with a zk-SNARK.':
    'Ví chỉ lưu hash của người giám hộ; mỗi người chấp thuận bằng một zk-SNARK.',
  'About 2 s to prove on a laptop, about 272k gas to verify on-chain.':
    'Khoảng 2 giây để tạo bằng chứng trên laptop, khoảng 272k gas để xác minh on-chain.',
  Thesis: 'Luận văn',
  Contracts: 'Contract',
  'Wallet UI': 'Giao diện ví',
  'An ordinary Ethereum account is one private key: lose it and the funds are gone. Social recovery lets a group of guardians restore access, but in the usual design the guardians are listed on-chain and sign in public, so anyone can see who protects a wallet and whom to phish or pressure. This thesis keeps the guardians private and still verifies everything on-chain.':
    'Một tài khoản Ethereum thường là một khoá riêng: mất khoá là mất tiền. Khôi phục xã hội cho phép một nhóm người giám hộ lấy lại quyền truy cập, nhưng trong thiết kế thông thường họ được liệt kê on-chain và ký công khai, nên ai cũng thấy ai bảo vệ ví nào và nên lừa hay gây áp lực lên ai. Luận văn này giữ kín người giám hộ mà vẫn xác minh mọi thứ on-chain.',
  'non-linear constraints in the guardian circuit': 'ràng buộc phi tuyến trong mạch giám hộ',
  'average proof generation (M1 Pro)': 'thời gian tạo bằng chứng trung bình (M1 Pro)',
  'gas to verify one proof on BSC testnet': 'gas để xác minh một bằng chứng trên BSC testnet',
  'repositories: contracts, bundler, UI': 'repo: contract, bundler, giao diện',
  Approach: 'Cách tiếp cận',
  'The wallet is an ERC-4337 smart-contract account, so its recovery rules live in code rather than in a single key, and it works without changes to the consensus protocol. Instead of guardian addresses it stores their hashes. A guardian approves a recovery by proving, in zero knowledge, that they know a key whose hash is on the list and that they signed the new owner’s address with it.':
    'Ví là một tài khoản smart contract ERC-4337, nên luật khôi phục nằm trong code chứ không nằm ở một khoá duy nhất, và chạy được mà không cần đổi giao thức đồng thuận. Thay vì địa chỉ người giám hộ, nó lưu hash của họ. Người giám hộ chấp thuận khôi phục bằng cách chứng minh, không tiết lộ gì thêm, rằng họ biết một khoá có hash nằm trong danh sách và đã dùng khoá đó ký địa chỉ chủ mới.',
  'Guardian signs': 'Người giám hộ ký',
  'EdDSA on BabyJubJub, over the new owner address': 'EdDSA trên BabyJubJub, ký địa chỉ chủ mới',
  Proof: 'Bằng chứng',
  'Circom circuit, generated with snarkjs': 'Mạch Circom, tạo bằng snarkjs',
  'Threshold met': 'Đủ ngưỡng',
  'ownership change is unlocked': 'mở khoá việc đổi chủ',
  'The circuit': 'Mạch',
  'Inputs: a fixed-size message, the guardian’s public key, and the R and S parts of an EdDSA signature. None of them are public.':
    'Đầu vào: một thông điệp kích thước cố định, khoá công khai của người giám hộ, và phần R và S của chữ ký EdDSA. Không phần nào được công khai.',
  'Outputs: the Poseidon hash of the guardian’s key, an increment value, and the new owner address taken from the signed 256-bit message. The contract compares the hash with its stored list.':
    'Đầu ra: hash Poseidon của khoá người giám hộ, một giá trị tăng dần, và địa chỉ chủ mới lấy từ thông điệp 256 bit đã ký. Contract so hash này với danh sách đã lưu.',
  'Built with circomlib’s EdDSAVerifier and Poseidon; circom compiles it to WebAssembly and R1CS, and snarkjs exports a Solidity verifier contract.':
    'Xây bằng EdDSAVerifier và Poseidon của circomlib; circom biên dịch ra WebAssembly và R1CS, còn snarkjs xuất contract xác minh bằng Solidity.',
  'Before choosing Poseidon and BabyJubJub, the thesis compares hash functions and curves by how cheap they are inside a circuit: a hash or curve that is cheap on a CPU can cost far more constraints.':
    'Trước khi chọn Poseidon và BabyJubJub, luận văn so sánh các hàm hash và đường cong theo chi phí bên trong mạch: hàm rẻ trên CPU có thể tốn nhiều ràng buộc hơn hẳn.',
  Measurements: 'Đo đạc',
  'Proof timings were measured on a MacBook M1 Pro (16 GB). Gas was measured on a local Hardhat network and on BSC testnet (3 December 2024); the testnet figures are below.':
    'Thời gian tạo bằng chứng đo trên MacBook M1 Pro (16 GB). Gas đo trên mạng Hardhat cục bộ và BSC testnet (3/12/2024); số bên dưới là của testnet.',
  'Circuit: 19,311 non-linear and 817 linear constraints, 21,131 wires; witness 660 KB, constraint file 3.97 MB.':
    'Mạch: 19.311 ràng buộc phi tuyến và 817 tuyến tính, 21.131 dây; witness 660 KB, file ràng buộc 3,97 MB.',
  'Proof generation 2,047 ms on average; verification 14.9 ms.':
    'Tạo bằng chứng trung bình 2.047 ms; xác minh 14,9 ms.',
  'First transfer, which also deploys the account: 288,088 gas. A later transfer: 96,942 gas.':
    'Giao dịch chuyển đầu tiên, kèm việc triển khai tài khoản: 288.088 gas. Giao dịch sau đó: 96.942 gas.',
  'Deploying the guardian contract: 2,854,890 gas. Verifying one guardian proof: 272,074 gas.':
    'Triển khai contract người giám hộ: 2.854.890 gas. Xác minh một bằng chứng: 272.074 gas.',
  'Hashes and zero-knowledge proofs instead of a public guardian list':
    'Hash và bằng chứng không tiết lộ thông tin thay cho danh sách giám hộ công khai',
  'A public guardian list tells an attacker exactly whom to target, and public signatures show who trusts whom.':
    'Danh sách công khai cho kẻ tấn công biết chính xác nên nhắm vào ai, và chữ ký công khai cho thấy ai tin ai.',
  'Guardian identities never appear on-chain':
    'Danh tính người giám hộ không bao giờ xuất hiện on-chain',
  'About 2 s of proving per guardian and about 272k gas per verification':
    'Khoảng 2 giây tạo bằng chứng cho mỗi người giám hộ và khoảng 272k gas mỗi lần xác minh',
  'Circuit-friendly cryptography (Poseidon, EdDSA on BabyJubJub)':
    'Mật mã thân thiện với mạch (Poseidon, EdDSA trên BabyJubJub)',
  'Verifying keccak and an Ethereum ECDSA signature inside a circuit takes far more constraints.':
    'Xác minh keccak và chữ ký ECDSA của Ethereum bên trong mạch tốn nhiều ràng buộc hơn hẳn.',
  'A circuit small enough to prove in about 2 s on a laptop':
    'Mạch đủ nhỏ để tạo bằng chứng trong khoảng 2 giây trên laptop',
  'Guardians need a separate BabyJubJub key pair, not their Ethereum key':
    'Người giám hộ cần một cặp khoá BabyJubJub riêng, không dùng được khoá Ethereum',
  'Limits and next steps': 'Giới hạn và hướng tiếp theo',
  'A research prototype. The thesis names its main gap: only the current owner can submit the new owner address, so recovery works when a key is leaked or compromised but not when it is lost outright. The proposed fix lets anyone submit it, relying on guardians to approve only requests they trust. Future work: lower gas and latency, a paymaster, limits and delays on large transfers, and hiding transaction parameters with zero knowledge too.':
    'Đây là bản mẫu nghiên cứu. Luận văn nêu rõ thiếu sót chính: chỉ chủ hiện tại mới gửi được địa chỉ chủ mới, nên khôi phục được khi khoá bị lộ hoặc bị chiếm, nhưng không được khi mất hẳn khoá. Cách sửa đề xuất là cho bất kỳ ai gửi, dựa vào việc người giám hộ chỉ chấp thuận yêu cầu họ tin. Hướng tiếp theo: giảm gas và độ trễ, thêm paymaster, giới hạn và trì hoãn giao dịch lớn, và giấu cả tham số giao dịch bằng zero-knowledge.',
  'A procedural world-map generator in the browser: plates, terrain, climate, rivers, peoples and nations from a single seed.':
    'Trình sinh bản đồ thế giới ngay trong trình duyệt: mảng kiến tạo, địa hình, khí hậu, sông, dân tộc và quốc gia từ một seed.',
  'Same seed, same world: guarded by tests.': 'Cùng seed, cùng thế giới: có test bảo vệ.',
  'Plate tectonics, erosion, climate, rivers, population and nations, computed in a Web Worker.':
    'Kiến tạo mảng, xói mòn, khí hậu, sông, dân số và quốc gia, tính trong Web Worker.',
  Live: 'Xem trực tiếp',
  'A generated world drawn as an old paper map, with nations in different colours, their names, rivers and mountains. Over its history nations appear and their borders spread.':
    'Một thế giới được sinh ra, vẽ như bản đồ giấy cũ, các quốc gia có màu khác nhau, kèm tên, sông và núi. Theo dòng lịch sử, các quốc gia xuất hiện và mở rộng biên giới.',
  'The political view of the world for the seed "portfolio", whose history runs from year 0 to 1000.':
    'Bản đồ chính trị của thế giới với seed "portfolio", có lịch sử từ năm 0 đến năm 1000.',
  'Type a seed and get a complete world: terrain, rivers and lakes, climate and biomes, population, nations, provinces, peoples, capitals and trade hubs. Every stage is a simulation or a graph algorithm rather than painted noise, and the whole thing is deterministic.':
    'Gõ một seed và nhận một thế giới hoàn chỉnh: địa hình, sông hồ, khí hậu và quần xã sinh vật, dân số, quốc gia, tỉnh, dân tộc, thủ đô và trung tâm thương mại. Mỗi giai đoạn là một mô phỏng hoặc thuật toán đồ thị chứ không phải nhiễu được tô màu, và toàn bộ là tất định.',
  'Voronoi cells per world by default': 'ô Voronoi mỗi thế giới theo mặc định',
  'pipeline stages, cached separately': 'giai đoạn trong pipeline, có cache',
  'terrain presets, from archipelago to rifted': 'kiểu địa hình, từ quần đảo đến vùng tách giãn',
  'of capitals land on the main city (was 54%)': 'thủ đô nằm ở thành phố chính (trước là 54%)',
  'The pipeline': 'Pipeline',
  'Each stage takes the previous stage’s mesh and returns a new one, and reports progress to the UI.':
    'Mỗi giai đoạn nhận lưới của giai đoạn trước, trả về lưới mới và báo tiến độ cho giao diện.',
  Mesh: 'Lưới',
  'jittered points, Delaunay / Voronoi, Lloyd relaxation':
    'điểm rải lệch, Delaunay / Voronoi, giãn đều Lloyd',
  Topography: 'Địa hình',
  'plates, noise, uplift, erosion': 'mảng kiến tạo, nhiễu, nâng lên, xói mòn',
  Hydrology: 'Thuỷ văn',
  'climate, biomes, lakes, rivers': 'khí hậu, quần xã sinh vật, hồ, sông',
  Population: 'Dân số',
  'climate fitness, water access, cities': 'độ hợp khí hậu, nguồn nước, thành phố',
  Geopolitics: 'Địa chính trị',
  'peoples, nations, provinces, capitals': 'dân tộc, quốc gia, tỉnh, thủ đô',
  'Mesh: one Lloyd relaxation pass moves points 70% of the way to their cell’s centroid, cutting the spread of cell areas from 0.19 to 0.14 (coefficient of variation) while keeping the map slightly irregular.':
    'Lưới: một lượt giãn đều Lloyd dời mỗi điểm 70% quãng đường về trọng tâm ô, giảm độ phân tán diện tích ô từ 0,19 xuống 0,14 (hệ số biến thiên) mà bản đồ vẫn hơi bất quy tắc.',
  'Plates: 4 to 7 plates with random velocities; a breadth-first search over the mesh gives every cell its distance to the nearest boundary and that boundary’s kind, so convergent edges raise mountain belts and divergent ones open rifts.':
    'Mảng kiến tạo: 4 đến 7 mảng với vận tốc ngẫu nhiên; duyệt theo chiều rộng trên lưới cho mỗi ô khoảng cách tới ranh giới gần nhất và loại ranh giới đó, nên ranh giới hội tụ dựng lên dãy núi còn ranh giới phân kỳ mở ra vùng tách giãn.',
  'Sea level: elevations are re-scaled (order preserved) so each preset hits a target share of land. Before this, land swung from 10% to 53% between seeds; now it stays within about 3 points.':
    'Mực nước biển: độ cao được co giãn lại (giữ nguyên thứ tự) để mỗi kiểu địa hình đạt tỉ lệ đất định trước. Trước đó, đất dao động từ 10% đến 53% giữa các seed; giờ chỉ lệch khoảng 3 điểm.',
  'Climate: three wind belts by latitude, moisture carried along the wind so windward slopes get rain and lee sides a rain shadow, then Whittaker-style biomes from temperature and aridity.':
    'Khí hậu: ba đới gió theo vĩ độ, hơi ẩm đi theo gió nên sườn đón gió có mưa còn sườn khuất gió thì khô, rồi quần xã sinh vật kiểu Whittaker theo nhiệt độ và độ khô.',
  'Nations: a Dijkstra-style flood from all seeds at once, where crossing a river, a ridge or into another people costs extra, so borders tend to follow geography and peoples without being forced to.':
    'Quốc gia: loang kiểu Dijkstra từ mọi điểm khởi đầu cùng lúc, băng qua sông, sống núi hay sang vùng dân tộc khác thì tốn thêm, nên biên giới thường theo địa lý và dân tộc mà không bị ép.',
  'Rivers that always reach somewhere': 'Sông nào cũng chảy tới đâu đó',
  'Raw terrain has pits that would trap water. A priority-flood fills them first: starting from the coast and always expanding from the lowest cell, every neighbour is raised to at least the current height plus a small epsilon, so every land cell ends with a way down to the sea. Flow is then accumulated from high to low, rivers are traced from their sources, later rivers join earlier ones at confluences, and each gets a Strahler order.':
    'Địa hình thô có những chỗ trũng giữ nước. Thuật toán priority-flood lấp chúng trước: bắt đầu từ bờ biển và luôn mở rộng từ ô thấp nhất, mỗi ô kề được nâng lên ít nhất bằng độ cao hiện tại cộng một epsilon nhỏ, nên ô đất nào cũng có đường xuống biển. Sau đó dòng chảy được cộng dồn từ cao xuống thấp, sông được lần từ nguồn, sông sau nhập vào sông trước ở chỗ hợp lưu, và mỗi sông có một bậc Strahler.',
  'Tests check the invariants: every river ends at the sea, a lake, another river or the map edge.':
    'Test kiểm tra các bất biến: sông nào cũng kết thúc ở biển, hồ, một con sông khác hoặc mép bản đồ.',
  'src/services/hydrology/river/flow.ts (excerpt)': 'src/services/hydrology/river/flow.ts (trích)',
  'Determinism, and a bug only a JIT could cause': 'Tính tất định, và một lỗi chỉ JIT mới gây ra',
  'All randomness goes through one seeded generator (an FNV-1a hash of the seed feeding an LCG), and loops and sort comparators have fixed tie-breaks. Even so, a reload test was flaky: the same seed sometimes gave a different world.':
    'Mọi sự ngẫu nhiên đi qua một bộ sinh có seed (hash FNV-1a của seed đưa vào một LCG), các vòng lặp và hàm so sánh đều có cách phân định cố định khi bằng nhau. Dù vậy, một test tải lại trang vẫn chập chờn: cùng seed đôi khi ra thế giới khác.',
  'The cause was a shuffle written as sort(() => random() - 0.5). A random comparator is not a valid ordering, so the result depends on the sort implementation, and Chrome’s Maglev JIT sorted differently from the interpreter. The fix was a proper seeded shuffle, and a guard test now fails if generation code calls Math.random() or sorts with a random comparator.':
    'Nguyên nhân là phép xáo trộn viết bằng sort(() => random() - 0.5). Hàm so sánh ngẫu nhiên không tạo ra một thứ tự hợp lệ, nên kết quả phụ thuộc vào cách cài đặt sort, và JIT Maglev của Chrome sắp xếp khác trình thông dịch. Cách sửa là dùng phép xáo trộn có seed đúng chuẩn, và giờ có một test canh gác báo lỗi nếu code sinh thế giới gọi Math.random() hoặc sắp xếp bằng hàm so sánh ngẫu nhiên.',
  'Keeping the page responsive': 'Giữ cho trang luôn mượt',
  'Generation runs in a Web Worker that posts stage progress; d3-delaunay objects cannot be cloned across threads, so the main thread rebuilds them from the returned points.':
    'Việc sinh thế giới chạy trong Web Worker và gửi tiến độ từng giai đoạn; đối tượng d3-delaunay không sao chép qua luồng khác được, nên luồng chính dựng lại chúng từ các điểm trả về.',
  'A cache keeps intermediate stages: changing only the number of nations re-runs geopolitics, not terrain and hydrology.':
    'Cache giữ các giai đoạn trung gian: chỉ đổi số quốc gia thì chỉ chạy lại địa chính trị, không chạy lại địa hình và thuỷ văn.',
  'Hover lookups are coalesced to one delaunay.find per animation frame; the 3D view is one merged vertex-coloured mesh, loaded only when opened.':
    'Tra cứu khi rê chuột được gộp thành một lần delaunay.find mỗi khung hình; chế độ 3D là một lưới gộp tô màu theo đỉnh, chỉ tải khi mở.',
  'An irregular Voronoi mesh instead of a square grid':
    'Lưới Voronoi bất quy tắc thay cho lưới vuông',
  'Square cells give blocky coasts and borders, and their neighbourhoods are not uniform.':
    'Ô vuông cho bờ biển và biên giới gãy khúc, và các ô kề nhau không đồng đều.',
  'Natural-looking shapes, and a neighbour graph every algorithm can share':
    'Hình dạng tự nhiên, và một đồ thị kề mà mọi thuật toán dùng chung được',
  'Geometry work up front, and the mesh must be rebuilt on the main thread after each worker run':
    'Phải tính hình học trước, và luồng chính phải dựng lại lưới sau mỗi lần worker chạy',
  'Rivers and ridges as costs, not hard borders':
    'Sông và sống núi là chi phí, không phải biên giới cứng',
  'Real borders often follow rivers and mountains, but not always.':
    'Biên giới thật thường đi theo sông và núi, nhưng không phải lúc nào cũng vậy.',
  'Borders follow geography and peoples without looking ruled':
    'Biên giới theo địa lý và dân tộc mà không trông như kẻ bằng thước',
  'Borders are harder to predict, so clean-up passes repair fragments and tiny nations':
    'Biên giới khó đoán hơn, nên phải có các lượt dọn dẹp để sửa mảnh vụn và quốc gia tí hon',
  'Live, with terrain painting, route finding between two points, shareable links and JSON export. The repository’s documents describe every stage and keep a list of the realism gaps still to fix, such as terrain that should come more fully from plate tectonics.':
    'Đang chạy, có vẽ địa hình, tìm đường giữa hai điểm, link chia sẻ và xuất JSON. Tài liệu trong repo mô tả từng giai đoạn và giữ danh sách những điểm chưa thật còn phải sửa, như địa hình nên bắt nguồn đầy đủ hơn từ kiến tạo mảng.',
  'A daily puzzle game: a new alien language every day, generated from the UTC date, with a built-in solver that proves every puzzle can be solved.':
    'Game giải đố mỗi ngày: mỗi ngày một ngôn ngữ ngoài hành tinh mới, sinh từ ngày UTC, có sẵn bộ giải chứng minh câu đố nào cũng giải được.',
  'Sounds, script, vocabulary and grammar all come from the date, with no backend.':
    'Âm thanh, chữ viết, từ vựng và ngữ pháp đều sinh từ ngày, không cần backend.',
  'A 10,000-seed test sweep checks the generator.':
    'Bộ sinh được kiểm tra bằng một lượt test 10.000 seed.',
  'The day’s inscription: sentences in an invented script with English translations underneath.':
    'Bia khắc của ngày: các câu viết bằng chữ tự chế, có bản dịch tiếng Anh bên dưới.',
  'A minimal pair on the inscription: sentences 2 and 3 differ only in the verb, which reveals the words for “chases” and “bites”.':
    'Một cặp tối thiểu trên bia: câu 2 và 3 chỉ khác động từ, nhờ đó lộ ra từ nghĩa là “chases” (đuổi) và “bites” (cắn).',
  'Each day the player gets a stone of 16 to 24 sentences in an unknown language, each with a translation, and must work out what every symbol means and how the grammar works, then solve puzzles that end with writing a whole passage in the alien script. Nothing is written by hand: the language, the stone and the puzzles are generated, and a solver checks that the day is fair.':
    'Mỗi ngày người chơi nhận một tấm bia 16 đến 24 câu bằng ngôn ngữ lạ, câu nào cũng có bản dịch, phải suy ra nghĩa từng ký hiệu và cách ngữ pháp hoạt động, rồi giải các câu đố, câu cuối là viết cả một đoạn bằng chữ ngoài hành tinh. Không có gì viết tay: ngôn ngữ, bia và câu đố đều được sinh ra, và bộ giải kiểm tra ngày đó có công bằng không.',
  'writing systems a day can be drawn in': 'hệ chữ viết có thể xuất hiện trong ngày',
  'word orders (SVO, SOV, VSO, VOS, OSV, OVS)': 'trật tự từ (SVO, SOV, VSO, VOS, OSV, OVS)',
  'optional sentence modules: questions, passive, …': 'mô-đun câu tuỳ chọn: câu hỏi, bị động, …',
  'seeds in the full test sweep': 'seed trong lượt test đầy đủ',
  'Generating a language': 'Sinh ra một ngôn ngữ',
  Sounds: 'Âm',
  '12 consonants, 5 vowels, 60 syllables': '12 phụ âm, 5 nguyên âm, 60 âm tiết',
  Vocabulary: 'Từ vựng',
  'one theme, ~22 words, 8 particles': 'một chủ đề, ~22 từ, 8 hạt ngữ pháp',
  Grammar: 'Ngữ pháp',
  'word order, plural, negation, tense, place': 'trật tự từ, số nhiều, phủ định, thì, nơi chốn',
  Quirks: 'Dị điểm',
  'rules no human language uses': 'quy tắc không ngôn ngữ nào của loài người dùng',
  Script: 'Chữ viết',
  'one of 24 writing systems': 'một trong 24 hệ chữ',
  'No syllable is shared between two meanings, so every symbol carries exactly one meaning and the player is never tricked by a homonym.':
    'Không âm tiết nào dùng chung cho hai nghĩa, nên mỗi ký hiệu mang đúng một nghĩa và người chơi không bao giờ bị từ đồng âm đánh lừa.',
  'Grammatical particles always attach at different points of the sentence, so their order is never ambiguous even in combinations the stone never showed.':
    'Các hạt ngữ pháp luôn gắn ở những vị trí khác nhau trong câu, nên thứ tự của chúng không bao giờ mơ hồ, kể cả ở tổ hợp chưa xuất hiện trên bia.',
  'Each day picks one or two sentence modules (questions, commands, possession, passive, subordinate clauses…) within a budget, and at most one "quirk", such as antonyms written as the reversed word or plurals written in bigger glyphs.':
    'Mỗi ngày chọn một hoặc hai mô-đun câu (câu hỏi, mệnh lệnh, sở hữu, bị động, mệnh đề phụ…) trong một ngân sách, và nhiều nhất một “dị điểm”, như từ trái nghĩa viết ngược lại hoặc số nhiều viết bằng chữ to hơn.',
  'The solver': 'Bộ giải',
  'For every sentence the solver knows two things: which symbols appear, and which pieces of meaning the translation contains. A symbol means X exactly when the set of sentences containing the symbol equals the set of sentences containing X. That turns deduction into comparing bit masks, one bit per sentence, which is fast enough to score hundreds of candidate sentences for every line of the stone.':
    'Với mỗi câu, bộ giải biết hai điều: ký hiệu nào xuất hiện, và bản dịch chứa những mẩu nghĩa nào. Một ký hiệu nghĩa là X đúng khi tập câu chứa ký hiệu đó trùng với tập câu chứa X. Nhờ vậy việc suy luận thành so sánh bit mask, mỗi câu một bit, đủ nhanh để chấm điểm hàng trăm câu ứng viên cho mỗi dòng trên bia.',
  'A day is accepted only if every symbol of the language ends with exactly one possible meaning; otherwise the generator tries another seed, up to 40 times.':
    'Một ngày chỉ được chấp nhận khi mọi ký hiệu của ngôn ngữ còn đúng một nghĩa; nếu không, bộ sinh thử seed khác, tối đa 40 lần.',
  'src/engine/solver.ts (excerpt, comments translated)':
    'src/engine/solver.ts (trích, chú thích đã dịch sang tiếng Anh)',
  'Building the stone': 'Dựng tấm bia',
  'Start from one simple sentence. At each step, try hundreds of candidates, each an existing sentence changed in exactly one place: another noun, plural, negation, tense, a place, a second clause.':
    'Bắt đầu từ một câu đơn. Mỗi bước thử hàng trăm ứng viên, mỗi ứng viên là một câu đã có và chỉ đổi đúng một chỗ: danh từ khác, số nhiều, phủ định, thì, nơi chốn, thêm mệnh đề thứ hai.',
  'Score each candidate by how ambiguous the whole language would still be, keep the best (the simpler one on a tie), and repeat until every symbol has one meaning. Then drop sentences the solver no longer needs.':
    'Chấm điểm mỗi ứng viên theo mức mơ hồ còn lại của cả ngôn ngữ, giữ câu tốt nhất (bằng nhau thì chọn câu đơn giản hơn), lặp lại đến khi ký hiệu nào cũng có một nghĩa. Sau đó bỏ những câu bộ giải không còn cần.',
  'On "liar" days one translation on the stone is wrong. The solver picks the sentence so that the stone is contradictory, removing that sentence resolves every contradiction, and removing any other sentence does not: the lie can be found, and only one way.':
    'Vào ngày “kẻ nói dối”, một bản dịch trên bia bị sai. Bộ giải chọn câu đó sao cho tấm bia mâu thuẫn, bỏ câu đó thì hết mọi mâu thuẫn, còn bỏ câu khác thì không: lời nói dối tìm ra được, và chỉ có một cách.',
  'Everything generated in the browser from the date': 'Mọi thứ sinh trong trình duyệt từ ngày',
  'Everyone should get the same language on the same day, with nothing to host or keep running.':
    'Ai cũng nên có cùng ngôn ngữ trong cùng một ngày, mà không phải vận hành máy chủ nào.',
  'No backend; any past day can be replayed exactly':
    'Không cần backend; ngày nào trong quá khứ cũng chơi lại được y hệt',
  'The answers are computable from the client bundle, so a determined player can cheat':
    'Đáp án tính được từ code phía client, nên người chơi quyết tâm vẫn gian lận được',
  'A solver for meanings, construction rules for word order':
    'Bộ giải cho nghĩa, luật dựng cho trật tự từ',
  'Exact set comparison on bit masks is fast enough to run inside the generator’s search loop.':
    'So sánh tập hợp chính xác bằng bit mask đủ nhanh để chạy ngay trong vòng tìm kiếm của bộ sinh.',
  'Every symbol is proven deducible on every accepted day':
    'Ngày nào được chấp nhận thì mọi ký hiệu đều được chứng minh là suy ra được',
  'Word-order deductions are not checked by the solver; they rely on minimal pairs and fixed particle positions':
    'Phần suy ra trật tự từ không được bộ giải kiểm tra; nó dựa vào các cặp tối thiểu và vị trí hạt cố định',
  'Live, with a new language every day (UTC), easy and advanced modes, a weekly rhythm of puzzle types, Vietnamese and English interfaces, and a Wordle-style result to share.':
    'Đang chạy, mỗi ngày một ngôn ngữ mới (UTC), có mức dễ và nâng cao, nhịp câu đố theo tuần, giao diện tiếng Việt và tiếng Anh, và kết quả kiểu Wordle để chia sẻ.',
  'Caro (Gomoku)': 'Cờ caro (Gomoku)',
  'Online play over WebRTC; the hardest AI runs the Rapfi engine in WebAssembly':
    'Chơi online qua WebRTC; AI mạnh nhất chạy engine Rapfi bằng WebAssembly',
  'CPU scheduler': 'Bộ lập lịch CPU',
  'Multi-level feedback queue simulation with CPU cores and process lifecycle':
    'Mô phỏng multi-level feedback queue với các nhân CPU và vòng đời tiến trình',
  'Turn-based 3D strategy game against 1–3 AIs, with AI self-play to measure pacing':
    'Game chiến thuật 3D theo lượt, đấu với 1–3 AI, có AI tự đấu để đo nhịp độ',
  Science: 'Khoa học',
  'Interactive chemistry, physics and biology; data pipeline from PubChem':
    'Hoá học, vật lý và sinh học tương tác; dữ liệu lấy từ PubChem',
  'Published npm package of React hooks': 'Gói React hook đã phát hành trên npm',
  'The room': 'Căn phòng',
  'My previous site: an interactive room that follows your clock':
    'Trang cũ của tôi: một căn phòng tương tác chạy theo đồng hồ của bạn (tiếng Anh)',
  'Account Abstraction Wallet with Social Recovery (ZK)':
    'Ví account abstraction với khôi phục xã hội (ZK)',
  'Master’s thesis': 'Luận văn thạc sĩ',
  Languages: 'Ngôn ngữ',
  'Backend & data': 'Backend và dữ liệu',
  'Google Calendar & Meet APIs': 'API Google Calendar và Meet',
  'Postgres job queues': 'Hàng đợi trong Postgres',
  'State machines': 'Máy trạng thái',
  'Versioned business rules': 'Luật nghiệp vụ có phiên bản',
  'Database migrations': 'Migration database',
  Delivery: 'Triển khai',
  'Computer science': 'Khoa học máy tính',
  'Graph algorithms': 'Thuật toán đồ thị',
  'Procedural generation': 'Sinh nội dung bằng thuật toán',
  'Computational geometry': 'Hình học tính toán',
  'The recovery page of the wallet. A new owner is proposed, and a ring shows 0 of 2 approvals while three guardians are waiting. Below are the guardians, shown only as hashes, and the rules.':
    'Trang khôi phục của ví. Một chủ mới đang được đề xuất, vòng tròn cho thấy 0 trên 2 lượt duyệt trong khi ba người giám hộ đang chờ. Bên dưới là danh sách người giám hộ, chỉ hiện dưới dạng hash, và các quy tắc.',
  'The wallet on a local test network: two of the three guardians must approve the new owner.':
    'Ví chạy trên mạng thử ở máy: cần hai trong ba người giám hộ duyệt chủ mới.',
  'How the parts fit': 'Các phần ghép với nhau',
  'The owner and the guardians take different paths. The owner signs a UserOperation, and a bundler pays the gas and sends it to the EntryPoint. A guardian makes the proof in the browser and sends it straight to the recovery contract. The app can use a hosted bundler, or my own on a local network.':
    'Chủ ví và người giám hộ đi hai đường khác nhau. Chủ ví ký một UserOperation, rồi bundler trả gas và gửi nó tới EntryPoint. Người giám hộ tạo bằng chứng ngay trong trình duyệt và gửi thẳng tới contract khôi phục. App dùng được bundler có sẵn trên mạng, hoặc bundler của tôi trên mạng ở máy.',
  'Architecture diagram. In the browser, the owner uses the wallet page, which signs an operation and hands it to a bundler. The bundler sends it to the EntryPoint on-chain, which creates the account through a factory the first time and then calls it. A guardian uses the guardian page, which makes a proof and sends it to the recovery contract. That contract gives the account its new owner.':
    'Sơ đồ kiến trúc. Trong trình duyệt, chủ ví dùng trang ví, trang này ký một thao tác và đưa cho bundler. Bundler gửi nó tới EntryPoint trên chuỗi; lần đầu EntryPoint tạo tài khoản qua factory, sau đó gọi tài khoản. Người giám hộ dùng trang giám hộ, trang này tạo bằng chứng và gửi tới contract khôi phục. Contract đó đặt chủ mới cho tài khoản.',
  'Amber: the smart account. It stays the same when its owner changes.':
    'Màu cam: tài khoản thông minh. Nó giữ nguyên khi đổi chủ.',
  'in the browser': 'trong trình duyệt',
  'on-chain': 'trên chuỗi',
  Owner: 'Chủ ví',
  'Wallet page': 'Trang ví',
  'signs the operation': 'ký thao tác',
  'pays the gas': 'trả gas',
  'first use': 'lần đầu',
  Account: 'Tài khoản',
  'holds the funds': 'giữ tiền',
  'Guardian page': 'Trang giám hộ',
  'makes the proof': 'tạo bằng chứng',
  'Recovery contract': 'Contract khôi phục',
  'key hashes, threshold': 'hash khoá, ngưỡng',
  proof: 'bằng chứng',
  'All the diagrams': 'Tất cả sơ đồ',
  'The guardian circuit. Three private inputs: the public key, the signature and the signed message. The key is hashed with Poseidon, the signature is checked against the key and the message, and the message is split in two. Three values come out in public: the key hash, the recovery counter and the new owner.':
    'Mạch của người giám hộ. Ba đầu vào riêng tư: khoá công khai, chữ ký và thông điệp đã ký. Khoá được băm bằng Poseidon, chữ ký được kiểm tra với khoá và thông điệp, còn thông điệp được tách làm hai. Ba giá trị đi ra công khai: hash của khoá, số đếm khôi phục và chủ mới.',
  'Amber: all the contract ever sees of a guardian’s key.':
    'Màu cam: tất cả những gì contract thấy được về khoá của người giám hộ.',
  'private inputs': 'đầu vào riêng tư',
  'public outputs': 'đầu ra công khai',
  'Public key': 'Khoá công khai',
  Signature: 'Chữ ký',
  Message: 'Thông điệp',
  'counter + new owner': 'số đếm + chủ mới',
  'Signature check': 'Kiểm chữ ký',
  'must be valid': 'phải hợp lệ',
  Split: 'Tách',
  '8 bytes + 24 bytes': '8 byte + 24 byte',
  'Key hash': 'Hash của khoá',
  'Recovery counter': 'Số đếm khôi phục',
  'New owner': 'Chủ mới',
  'What the contract checks': 'Contract kiểm tra những gì',
  'A valid proof alone is not enough. The contract first compares the public values with its own state, and runs the expensive check, the proof itself, last. The counter goes up after every recovery, so an old proof cannot be used for the next one.':
    'Chỉ có bằng chứng hợp lệ thì chưa đủ. Contract so các giá trị công khai với trạng thái của nó trước, rồi mới chạy bước tốn kém nhất là kiểm tra chính bằng chứng. Số đếm tăng sau mỗi lần khôi phục, nên bằng chứng cũ không dùng lại được cho lần sau.',
  'Values match': 'Giá trị khớp',
  'a listed key hash, the current counter, the proposed owner':
    'hash khoá có trong danh sách, số đếm hiện tại, chủ được đề xuất',
  'Still needed': 'Còn cần',
  'the threshold is not reached yet': 'chưa đủ ngưỡng',
  'First approval': 'Duyệt lần đầu',
  'this guardian has not approved before': 'người giám hộ này chưa duyệt',
  'Proof valid': 'Bằng chứng hợp lệ',
  'Groth16 verifier, then the approval is recorded': 'bộ kiểm Groth16, rồi ghi nhận lượt duyệt',
  'checks the proof against the stored hashes': 'kiểm tra bằng chứng với các hash đã lưu',
  'A sentence in an invented script.': 'Một câu bằng chữ viết tự tạo.',
};

/** Names and terms that stay the same in Vietnamese. */
export const sameInVietnamese = [
  'Calendar + Meet',
  'Postgres',
  'Next.js',
  'Express',
  'Express · OpenAPI',
  'Worker',
  'Google Calendar & Meet',
  'Migrator',
  'HTTP',
  'DDL',
  'SKIP LOCKED',
  'Email',
  'Vịnh Mây (Cloud Bay)',
  '2026',
  'code-analyst',
  'code-planner',
  'impact-analyst',
  'flow-analyst',
  'AI Manager',
  'Claude Code · Codex',
  'id',
  'Bundler',
  'Fantasy World',
  'Decipher',
  'Tidecrown',
  'react-hook-utils',
  'TypeScript',
  'JavaScript',
  'SQL',
  'Solidity',
  'Circom',
  'Frontend',
  'React',
  'Vite',
  'Tailwind CSS',
  'Zustand',
  'Three.js',
  'Web Workers',
  'Node.js',
  'NestJS',
  'PostgreSQL',
  'Supabase',
  'Drizzle',
  'Redis',
  'WebSocket',
  'OpenAPI',
  'Idempotency',
  'RBAC',
  'Docker',
  'GitHub Actions',
  'Railway',
  'Playwright',
  'Vitest',
  'zk-SNARKs',
  'ERC-4337',
  'EntryPoint',
  'Factory',
  'EdDSA',
  'Poseidon',
  'hash',
];
