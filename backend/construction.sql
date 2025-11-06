-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Jan 30, 2025 at 06:12 AM
-- Server version: 8.0.39
-- PHP Version: 8.3.16

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `construction`
--

-- --------------------------------------------------------

--
-- Table structure for table `articles`
--

CREATE TABLE `articles` (
  `id` bigint UNSIGNED NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `author` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `content` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` int NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `articles`
--

INSERT INTO `articles` (`id`, `title`, `slug`, `author`, `content`, `image`, `status`, `created_at`, `updated_at`) VALUES
(2, 'Dummy article title', 'dummy-article-title', 'Mohit', 'dummy content', '17380413862.jpg', 1, '2025-01-27 10:00:41', '2025-01-27 23:16:27'),
(5, 'Some Article', 'some-article', 'Mohit', '<p>Some Article</p>', '17380413695.jpg', 1, '2025-01-27 21:58:53', '2025-01-27 23:16:10');

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `uuid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempts` tinyint UNSIGNED NOT NULL,
  `reserved_at` int UNSIGNED DEFAULT NULL,
  `available_at` int UNSIGNED NOT NULL,
  `created_at` int UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_jobs` int NOT NULL,
  `pending_jobs` int NOT NULL,
  `failed_jobs` int NOT NULL,
  `failed_job_ids` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `options` mediumtext COLLATE utf8mb4_unicode_ci,
  `cancelled_at` int DEFAULT NULL,
  `created_at` int NOT NULL,
  `finished_at` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `members`
--

CREATE TABLE `members` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `job_title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `linkedin_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` int NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `members`
--

INSERT INTO `members` (`id`, `name`, `image`, `job_title`, `linkedin_url`, `status`, `created_at`, `updated_at`) VALUES
(2, 'Sabbir Hassan Shuvo', '17381263932.png', 'Businessman', 'https//www.google.com', 1, '2025-01-28 20:38:46', '2025-01-28 22:53:14'),
(4, 'Akbar Suktar', '17381212194.jpg', 'Programmer', 'https://chat.deepseek.com/', 0, '2025-01-28 21:26:59', '2025-01-28 21:27:00'),
(5, 'Akbar Suktar', '17381212215.jpg', 'Programmer', 'https://chat.deepseek.com/', 0, '2025-01-28 21:27:00', '2025-01-28 21:27:01'),
(6, 'Ajim Kabar', '17381218966.jpg', 'Ai Developer', 'https://chat.deepseek.com/', 1, '2025-01-28 21:28:29', '2025-01-28 21:38:16');

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int UNSIGNED NOT NULL,
  `migration` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2025_01_10_185913_create_personal_access_tokens_table', 2),
(6, '2025_01_16_113008_create_services_table', 3),
(7, '2025_01_16_131045_create_temp_images_table', 4),
(10, '2025_01_26_034613_create_projects_table', 5),
(11, '2025_01_27_153230_create_articles_table', 6),
(12, '2025_01_28_052546_create_testimonials_table', 7),
(13, '2025_01_29_021144_create_members_table', 8);

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tokenable_id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `abilities` text COLLATE utf8mb4_unicode_ci,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `personal_access_tokens`
--

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(5, 'App\\Models\\User', 1, 'token', '025194817df911672da4948e804207859c8fa0b54512af0d2e70b72b3b398ea5', '[\"*\"]', NULL, NULL, '2025-01-13 09:41:20', '2025-01-13 09:41:20'),
(6, 'App\\Models\\User', 1, 'token', '4a63c11d12a7d99315f2a00de04bd63c1c99ffe0acb973fd03032f6c7f708e3d', '[\"*\"]', NULL, NULL, '2025-01-13 09:41:52', '2025-01-13 09:41:52'),
(7, 'App\\Models\\User', 1, 'token', 'f5acd8005e41510b09b402e38ff909d3e242782c9d4d7f6a2d4f39f53abe7b5d', '[\"*\"]', NULL, NULL, '2025-01-15 02:57:12', '2025-01-15 02:57:12'),
(8, 'App\\Models\\User', 1, 'token', '9739106ff34f08ce1683677bb5bb843cfa6f154405a3ba5aa46f3c5010a281e0', '[\"*\"]', NULL, NULL, '2025-01-15 09:19:18', '2025-01-15 09:19:18'),
(9, 'App\\Models\\User', 1, 'token', 'c75e66a0a324498e2e865760113914a87091d77cd007c83d6f80adf503c346c2', '[\"*\"]', NULL, NULL, '2025-01-15 09:19:27', '2025-01-15 09:19:27'),
(10, 'App\\Models\\User', 1, 'token', '89ce985ec5f0a5906e5c4d00f9576118b314213b7538c9f2ec5685ef43145a0c', '[\"*\"]', NULL, NULL, '2025-01-15 09:23:35', '2025-01-15 09:23:35'),
(11, 'App\\Models\\User', 1, 'token', '13183f018e442e6398d56a578c5558539ee22ce4e11b5b93fd64cbe6b75657f0', '[\"*\"]', NULL, NULL, '2025-01-15 09:24:32', '2025-01-15 09:24:32'),
(12, 'App\\Models\\User', 1, 'token', '8b909565ccb1993d43ddda83b04b18fe775fdf0f2d491835a7f094fa25386385', '[\"*\"]', NULL, NULL, '2025-01-15 09:26:02', '2025-01-15 09:26:02'),
(13, 'App\\Models\\User', 1, 'token', 'ba3eda4e2d76cbe323dcf8f46a696c9949492eb085fe3940aa98020e8ec2c197', '[\"*\"]', NULL, NULL, '2025-01-15 09:27:14', '2025-01-15 09:27:14'),
(14, 'App\\Models\\User', 1, 'token', 'ec1da54fb7bf57a60a16754c7de96370be6b4f8a2442b243e127c72a01b1be20', '[\"*\"]', NULL, NULL, '2025-01-15 09:28:16', '2025-01-15 09:28:16'),
(15, 'App\\Models\\User', 1, 'token', 'f17520de5f657d91f75253bfba7e92187ecbcf1636f414da9f46122aade376fc', '[\"*\"]', NULL, NULL, '2025-01-15 09:29:18', '2025-01-15 09:29:18'),
(16, 'App\\Models\\User', 1, 'token', '25ef9fbaa4b99f0cca5191633b3d446f3cf06a1aa26368c2181a7f7f3c6b9a09', '[\"*\"]', NULL, NULL, '2025-01-15 09:30:01', '2025-01-15 09:30:01'),
(17, 'App\\Models\\User', 1, 'token', 'eb77067103a6a5850825eb3c4c962cab11258c40ab8d6b1d38a916bde0a34b99', '[\"*\"]', NULL, NULL, '2025-01-15 09:55:19', '2025-01-15 09:55:19'),
(18, 'App\\Models\\User', 1, 'token', 'b559905d4dd8ef50f2fc2f952c4a052e991da222c5ed1087f27b3f8206ca9285', '[\"*\"]', NULL, NULL, '2025-01-15 09:58:38', '2025-01-15 09:58:38'),
(19, 'App\\Models\\User', 1, 'token', 'a566e504fcfd5d61596dd68bdcf98f2b36414c658b49878211d5214ade8ce35e', '[\"*\"]', NULL, NULL, '2025-01-15 10:00:45', '2025-01-15 10:00:45'),
(20, 'App\\Models\\User', 1, 'token', '374832bfdfd3831a130f3b80db32ad788b808c233c516a08acd951c330f2282e', '[\"*\"]', NULL, NULL, '2025-01-15 10:04:55', '2025-01-15 10:04:55'),
(21, 'App\\Models\\User', 1, 'token', '031b3d081da10762233cebcbfb02c1ea795438f50dac8bba6d56d52593022d48', '[\"*\"]', NULL, NULL, '2025-01-15 10:06:31', '2025-01-15 10:06:31'),
(22, 'App\\Models\\User', 1, 'token', '2060db6c6235104c02f7bfeab3154423ae852aed6cdad9f07810dfd8888eadd3', '[\"*\"]', '2025-01-30 00:12:32', NULL, '2025-01-15 11:07:46', '2025-01-30 00:12:32'),
(23, 'App\\Models\\User', 1, 'token', '4179aed4de0aa1511cbf79784d626f8ce57c724f32ff77b66fd45b3746f6fd60', '[\"*\"]', NULL, NULL, '2025-01-15 11:09:19', '2025-01-15 11:09:19'),
(24, 'App\\Models\\User', 1, 'token', '2d99ab6aad54e9cbf1f0242fbf04a0e7042edc84d4a4427fa571cf2832bbd3bc', '[\"*\"]', NULL, NULL, '2025-01-15 11:09:59', '2025-01-15 11:09:59'),
(25, 'App\\Models\\User', 1, 'token', 'bdb64729ccbc7a2b48e4be24714355b7099ba04dbf39994fa1ad45243b14eb21', '[\"*\"]', NULL, NULL, '2025-01-16 00:58:34', '2025-01-16 00:58:34'),
(26, 'App\\Models\\User', 1, 'token', '150aab77fc48fc7cd9581d024d14f434d77d5aee271eade6a4f6dc1f62f7e74b', '[\"*\"]', NULL, NULL, '2025-01-16 00:58:36', '2025-01-16 00:58:36'),
(27, 'App\\Models\\User', 1, 'token', '3eb3712ce4d9c4e229c56191f92d1529bb72e324c48d5c0775ef629987ebe655', '[\"*\"]', NULL, NULL, '2025-01-16 01:34:59', '2025-01-16 01:34:59'),
(28, 'App\\Models\\User', 1, 'token', '8a32cf18b09c1d8889a8d084b3a00a7d08d1b88ce3841c380f0743f69493f6e4', '[\"*\"]', '2025-01-29 20:33:14', NULL, '2025-01-16 04:26:31', '2025-01-29 20:33:14');

-- --------------------------------------------------------

--
-- Table structure for table `projects`
--

CREATE TABLE `projects` (
  `id` bigint UNSIGNED NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `short_desc` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `content` text COLLATE utf8mb4_unicode_ci,
  `construction_type` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sector` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `location` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `projects`
--

INSERT INTO `projects` (`id`, `title`, `slug`, `short_desc`, `content`, `construction_type`, `sector`, `location`, `image`, `status`, `created_at`, `updated_at`) VALUES
(3, 'Dummy project title agminq', 'dummy-project-title-agminq', 'dummy short desc agminq', 'dummy content', 'commercial construction', 'education', 'delhi', '17378664653.jpeg', '1', '2025-01-25 22:41:05', '2025-01-25 22:41:07'),
(4, 'New Project', 'new-project', 'New Project', '<p>New Project </p>', 'Residential construction', NULL, 'Konabari', NULL, '1', '2025-01-26 03:49:28', '2025-01-26 03:49:28'),
(5, 'hfjgjghhj', 'new-service', 'hfghfgh', '<p>hfghfghfghf</p>', 'Commercial construction', 'Education', 'Konabari', NULL, '1', '2025-01-26 04:54:23', '2025-01-26 04:54:23'),
(6, 'ffgdfgdgdfdf', 'some-time', 'fghfghfghfgh', '<p>hgdghfghfghfhfghf</p>', 'Residential construction', 'IT', 'Konabari', NULL, '1', '2025-01-26 05:01:31', '2025-01-26 05:01:31'),
(7, 'sfgdfgd', 'fgdfgdfgd', 'sdfgdfgdf', '<p>fgdfgdfg</p>', 'Industrial construction', 'Mediacal', 'Konabari', NULL, '1', '2025-01-26 05:07:45', '2025-01-26 05:07:45'),
(8, 'fsadfsdfsdf', 'same-thing', 'dfsdfsdfsd', '<p>fsdfsdfsdfsdfsdfrrf efdfsdfsadfsadfsdf</p>', 'Commercial construction', 'Mediacal', 'Konabari', NULL, '1', '2025-01-26 05:13:23', '2025-01-26 05:13:23'),
(9, 'kghjghj', 'hgjghjghj', 'hjghjghj', '<p>hgjghjghjghj</p>', 'Commercial construction', 'Mediacal', 'ghjghjghjgj', NULL, '0', '2025-01-26 06:24:40', '2025-01-26 06:24:40'),
(10, 'gytyjghjghj', 'some-time-new', 'trthfghfghfurtrrrrrrrrrrrrrrrrrrrrrr', '<p>yjfhjhgfjfj</p>', 'Residential construction', 'IT', 'hjghjgjryuryuj', '173799094610.jpg', '1', '2025-01-26 06:31:26', '2025-01-27 09:15:48'),
(11, 'ytyjjf', 'fjghjghj', 'rfhdhdfghf', '<p>gfghfghfghfghfgh</p>', 'Residential construction', 'Mediacal', 'hjghjg', '173799074211.jpg', '0', '2025-01-26 06:44:33', '2025-01-27 09:12:24'),
(14, 'thgh', 'ffhfghfgh', 'ghfghfggh', '<p>gfhfghfg</p>', 'Residential construction', 'Mediacal', 'hgfhfgh', '173797702514.jpg', '0', '2025-01-26 20:45:34', '2025-01-27 05:23:48');

-- --------------------------------------------------------

--
-- Table structure for table `services`
--

CREATE TABLE `services` (
  `id` bigint UNSIGNED NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `short_desc` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `content` text COLLATE utf8mb4_unicode_ci,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` int NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `services`
--

INSERT INTO `services` (`id`, `title`, `slug`, `short_desc`, `content`, `image`, `status`, `created_at`, `updated_at`) VALUES
(6, 'New Dummy Sabbir', 'new-dummy-sabbir', 'This is a new dummy short description3', 'This is new dummy content3', NULL, 1, '2025-01-19 13:22:18', '2025-01-19 13:22:18'),
(7, 'New Dummy Sabbir', 'new-dummy-sabbir', 'This is a new dummy short description3', 'This is new dummy content3', NULL, 1, '2025-01-19 13:22:20', '2025-01-19 13:22:20'),
(8, 'New Dummy Sabbir', 'new-dummy-sabbir', 'This is a new dummy short description3', 'This is new dummy content3', NULL, 1, '2025-01-19 13:22:22', '2025-01-19 13:22:22'),
(9, 'New Dummy Sabbir', 'new-dummy-sabbir', 'This is a new dummy short description3', 'This is new dummy content3', NULL, 1, '2025-01-19 13:22:23', '2025-01-19 13:22:23'),
(10, 'New Dummy Sabbir', 'new-dummy-sabbir', 'This is a new dummy short description3', 'This is new dummy content3', NULL, 1, '2025-01-19 13:22:27', '2025-01-19 13:22:27'),
(11, 'New Dummy Sabbir', 'new-dummy-sabbir', 'This is a new dummy short description3', 'This is new dummy content3', NULL, 1, '2025-01-19 13:22:28', '2025-01-19 13:22:28'),
(12, 'New Dummy Sabbir', 'new-dummy-sabbir', 'This is a new dummy short description3', 'This is new dummy content3', NULL, 1, '2025-01-19 13:22:30', '2025-01-19 13:22:30'),
(13, 'New Dummy Sabbir', 'new-dummy-sabbir', 'This is a new dummy short description3', 'This is new dummy content3', '173732488113.png', 1, '2025-01-19 16:14:41', '2025-01-19 16:14:41'),
(14, 'This content type of Shareware', 'shareware', 'SharewareSharewareSharewareSharewareShareware', 'SharewareSharewareSharewareSharewareSharewareSharewareShareware', NULL, 1, '2025-01-21 03:58:38', '2025-01-21 03:58:38'),
(15, 'This is dummy testr', 'this-is-dummy-testr', 'This is dummy testrThis is dummy testrThis is dummy testrThis is dummy testr', 'This is dummy testrThis is dummy testrThis is dummy testr', NULL, 1, '2025-01-21 04:04:42', '2025-01-21 04:04:42'),
(16, 'Some this new', 'some-this-new', 'Some this new', '<p><strong>Some this new</strong></p>', NULL, 1, '2025-01-21 04:15:54', '2025-01-21 04:15:54'),
(17, 'Same thing', 'same-thing', 'Same thing', '<p>Same thing</p>', NULL, 1, '2025-01-21 09:29:43', '2025-01-21 09:29:43'),
(18, 'Some Time New', 'some-time-new', 'Some Time New', '<p>Some <strong>Time</strong> </p>', '173747556218.jpg', 1, '2025-01-21 10:06:02', '2025-01-25 21:29:24'),
(19, 'New Service', 'new-service', 'New Service', '<p>New Service</p>', '173786255319.jpg', 1, '2025-01-25 21:35:53', '2025-01-25 21:35:56'),
(21, 'ZAZZ', 'xxxxaa', 'aSAs', '<p>assasasaGFFSDG</p>', NULL, 0, '2025-01-26 06:57:05', '2025-01-26 06:57:24'),
(22, 'New Dummy Sabbir', 'new-dummy-sabbirf', 'This is a new dummy short description3', 'This is new dummy content3', '173794634622.png', 1, '2025-01-26 20:52:26', '2025-01-26 20:52:27');

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_activity` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('0xaaxqT9Bt7cztggrStlDp17RaDorD8WAIDKuNEP', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiV2Uxb0haVHhhNnVtMmE0SEN3VFhnZkw0OUdMb1ByT0pqeG85WVpyeCI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fX0=', 1736676590),
('4QAqG1bG0OXnNYQnacwbYYkkouJOzzZ750cH8tUC', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/132.0.0.0 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiRkh1blNONklZcUtyU3NxT0hvRkZ2cnVBcmVaNjJUdEZYRzJPVUtnRyI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fX0=', 1738202272),
('cs6jwyVEmmCLYvxpULtg13ztEjqfNIUZre4zT2Ga', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiN3VRT21yeGhSOVduazFtYzJWYTFTQUVYUUZwbWw2U1RXakI0VEE3ayI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fX0=', 1736534826),
('fhvUzQ3aVf3TIGjcy1J8EkAOlTuvPfi9RfUTj4kv', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiQjBPTmdqOUNLSkNBeWkzUnVPY0Nxemh1Uzh4Slp2cGlHM3ZRWExTNCI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fX0=', 1736749699),
('k1pKVhsG7S6SPA5HS4mnPbO24CyqAu6m5Wzl6BsV', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/132.0.0.0 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiZE1UWGZZQWFGQnQ3MW5CRFB2MEJRTXpBeVphVGZHM2ZPY0puWUpyVSI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fX0=', 1738217429),
('os9cJEI0cnz5qvZtruqVmDoorUfg8yfgC0E0f4JY', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiZFBoRWliQTJTSFYxZWlocjA4dGU4ZXhlM1BmN2hOZDlvZnhvUktGUyI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fX0=', 1736765369),
('pZA0PWUvxOIlt73TafpDETA7tDYEBuQe8zFFwdPJ', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/132.0.0.0 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiYjNTWmN1dW1FT3ptb3RvRjNLaXBSYVJ5SzhxcndKbFJnd1EzVkdrbCI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fX0=', 1738117207),
('U5yZ2QNLxSVcuIMAvGIz7N7FI2xUtrK4We7S33g3', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiQzNmWHh2RDNRa0VlYVhYcEFnN2dkdHJGZHN5Z1F6eTZyOWZuTFI1ZiI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fX0=', 1736662089),
('yPfosy5ZVD0EAnCe7qa4En9PJMcUsgFdfyGFcwRe', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiYVVNcmVvMjNDcDZKajNjZVBFZmRpSEtJYmFnUmcxaWxiU0xqa2NsViI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fX0=', 1736926372);

-- --------------------------------------------------------

--
-- Table structure for table `temp_images`
--

CREATE TABLE `temp_images` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `temp_images`
--

INSERT INTO `temp_images` (`id`, `name`, `created_at`, `updated_at`) VALUES
(1, '1737034777.jpg', '2025-01-16 07:39:37', '2025-01-16 07:39:37'),
(2, '1737108073.png', '2025-01-17 04:01:13', '2025-01-17 04:01:13'),
(3, '1737108329.png', '2025-01-17 04:05:29', '2025-01-17 04:05:29'),
(4, '1737108527.png', '2025-01-17 04:08:47', '2025-01-17 04:08:47'),
(5, '1737109774.png', '2025-01-17 04:29:34', '2025-01-17 04:29:34'),
(6, '1737321974.jpg', '2025-01-19 15:26:14', '2025-01-19 15:26:14'),
(7, '1737324353.jpg', '2025-01-19 16:05:53', '2025-01-19 16:05:53'),
(8, '1737324477.png', '2025-01-19 16:07:57', '2025-01-19 16:07:57'),
(9, '1737324797.png', '2025-01-19 16:13:17', '2025-01-19 16:13:17'),
(10, '1737475477.jpg', '2025-01-21 10:04:37', '2025-01-21 10:04:37'),
(11, '1737475555.jpg', '2025-01-21 10:05:55', '2025-01-21 10:05:55'),
(12, '1737506528.jpg', '2025-01-21 18:42:08', '2025-01-21 18:42:08'),
(13, '1737861282.jpg', '2025-01-25 21:14:42', '2025-01-25 21:14:42'),
(14, '1737861335.jpg', '2025-01-25 21:15:35', '2025-01-25 21:15:35'),
(15, '1737861849.jpg', '2025-01-25 21:24:09', '2025-01-25 21:24:09'),
(16, '1737862551.jpg', '2025-01-25 21:35:51', '2025-01-25 21:35:51'),
(17, '1737866228.jpeg', '2025-01-25 22:37:08', '2025-01-25 22:37:08'),
(18, '1737866435.jpeg', '2025-01-25 22:40:35', '2025-01-25 22:40:35'),
(19, '1737879273.jpg', '2025-01-26 02:14:33', '2025-01-26 02:14:33'),
(20, '1737893982.jpg', '2025-01-26 06:19:43', '2025-01-26 06:19:43'),
(21, '1737896056.jpg', '2025-01-26 06:54:16', '2025-01-26 06:54:16'),
(22, '1737896223.jpg', '2025-01-26 06:57:03', '2025-01-26 06:57:03'),
(23, '1737945467.jpg', '2025-01-26 20:37:47', '2025-01-26 20:37:47'),
(24, '1737945933.jpg', '2025-01-26 20:45:33', '2025-01-26 20:45:33'),
(25, '1737946328.png', '2025-01-26 20:52:08', '2025-01-26 20:52:08'),
(26, '1737966429.jpg', '2025-01-27 02:27:09', '2025-01-27 02:27:09'),
(27, '1737976978.jpg', '2025-01-27 05:22:58', '2025-01-27 05:22:58'),
(28, '1737977023.jpg', '2025-01-27 05:23:43', '2025-01-27 05:23:43'),
(29, '1737990738.jpg', '2025-01-27 09:12:18', '2025-01-27 09:12:18'),
(30, '1737990944.jpg', '2025-01-27 09:15:44', '2025-01-27 09:15:44'),
(31, '1737993588.png', '2025-01-27 09:59:48', '2025-01-27 09:59:48'),
(32, '1737993899.png', '2025-01-27 10:04:59', '2025-01-27 10:04:59'),
(33, '1737995322.png', '2025-01-27 10:28:42', '2025-01-27 10:28:42'),
(34, '1737995442.png', '2025-01-27 10:30:42', '2025-01-27 10:30:42'),
(35, '1738030194.jpg', '2025-01-27 20:09:54', '2025-01-27 20:09:54'),
(36, '1738034134.jpg', '2025-01-27 21:15:34', '2025-01-27 21:15:34'),
(37, '1738034936.jpg', '2025-01-27 21:28:56', '2025-01-27 21:28:56'),
(38, '1738034958.jpg', '2025-01-27 21:29:18', '2025-01-27 21:29:18'),
(39, '1738036730.jpg', '2025-01-27 21:58:50', '2025-01-27 21:58:50'),
(40, '1738041362.jpg', '2025-01-27 23:16:02', '2025-01-27 23:16:02'),
(41, '1738041384.jpg', '2025-01-27 23:16:24', '2025-01-27 23:16:24'),
(42, '1738043562.png', '2025-01-27 23:52:42', '2025-01-27 23:52:42'),
(43, '1738044270.jpg', '2025-01-28 00:04:30', '2025-01-28 00:04:30'),
(44, '1738044358.png', '2025-01-28 00:05:58', '2025-01-28 00:05:58'),
(45, '1738054240.jpg', '2025-01-28 02:50:40', '2025-01-28 02:50:40'),
(46, '1738055588.jpg', '2025-01-28 03:13:08', '2025-01-28 03:13:08'),
(47, '1738055632.jpg', '2025-01-28 03:13:52', '2025-01-28 03:13:52'),
(48, '1738074878.jpg', '2025-01-28 08:34:38', '2025-01-28 08:34:38'),
(49, '1738118098.png', '2025-01-28 20:34:58', '2025-01-28 20:34:58'),
(50, '1738118295.jpg', '2025-01-28 20:38:15', '2025-01-28 20:38:15'),
(51, '1738118792.png', '2025-01-28 20:46:32', '2025-01-28 20:46:32'),
(52, '1738121216.jpg', '2025-01-28 21:26:56', '2025-01-28 21:26:56'),
(53, '1738121306.jpg', '2025-01-28 21:28:26', '2025-01-28 21:28:26'),
(54, '1738121894.jpg', '2025-01-28 21:38:14', '2025-01-28 21:38:14'),
(55, '1738126391.png', '2025-01-28 22:53:11', '2025-01-28 22:53:11');

-- --------------------------------------------------------

--
-- Table structure for table `testimonials`
--

CREATE TABLE `testimonials` (
  `id` bigint UNSIGNED NOT NULL,
  `testimonial` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `citation` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` int NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `testimonials`
--

INSERT INTO `testimonials` (`id`, `testimonial`, `citation`, `image`, `status`, `created_at`, `updated_at`) VALUES
(3, 'Hello Iam Sabbir Hassan', 'Sabbir Shuvo', '17380556343.jpg', 1, '2025-01-28 02:50:47', '2025-01-28 03:13:56'),
(4, '\"Amazing experience! The team was professional and extremely helpful.\"', 'Sabbir Shuvo', '17380748854.jpg', 1, '2025-01-28 08:34:45', '2025-01-28 08:34:47');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'Khan Akbar', 'test@example.com', '2025-01-13 01:52:51', '$2y$12$IgAMM.GKc/yVYC9zKUAhZOcBa3EmS3Lb.jWsaMjxH1Gw3N9XBVu72', 'l0K8JOmEAE', '2025-01-13 01:52:51', '2025-01-13 01:52:51');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `articles`
--
ALTER TABLE `articles`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `members`
--
ALTER TABLE `members`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`);

--
-- Indexes for table `projects`
--
ALTER TABLE `projects`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `services`
--
ALTER TABLE `services`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `temp_images`
--
ALTER TABLE `temp_images`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `testimonials`
--
ALTER TABLE `testimonials`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `articles`
--
ALTER TABLE `articles`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `members`
--
ALTER TABLE `members`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=29;

--
-- AUTO_INCREMENT for table `projects`
--
ALTER TABLE `projects`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `services`
--
ALTER TABLE `services`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT for table `temp_images`
--
ALTER TABLE `temp_images`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=56;

--
-- AUTO_INCREMENT for table `testimonials`
--
ALTER TABLE `testimonials`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
