<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\TempImage;
use Illuminate\Support\Facades\File;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Validator;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;

class ArticleController extends Controller
{
    // This method will fetch all articles
    public function index()
    {
        $articles = Article::orderBy('created_at', 'desc')->get();
        return response()->json([
            'status' => true,
            'data' => $articles,
        ]);
    }

    // This method will fetch a single article
    public function show($id)
    {
        $article = Article::find($id);

        if ($article == null) {
            return response()->json([
                'status' => false,
                'message' => 'Article not found',
            ]);
        }

        return response()->json([
            'status' => true,
            'data' => $article,
        ]);
    }

    // This method will create a new article
    public function store(Request $request)
    {
        $request->merge(['slug' => Str::slug($request->slug)]);

        $validator = Validator::make($request->all(), [
            'title' => 'required',
            'slug' => 'required|unique:articles,slug',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors(),
            ]);
        }

        $article = new Article();
        $article->title = $request->title;
        $article->slug = Str::slug($request->slug);
        $article->author = $request->author;
        $article->content = $request->content;
        $article->status = $request->status;
        $article->save();
        if ($request->imageId > 0) {
            $temImage = TempImage::find($request->imageId);
            if ($temImage != null) {
                $ext = pathinfo($temImage->name, PATHINFO_EXTENSION);
                $filename = strtotime('now') . $article->id . '.' . $ext;

                // Source Path
                $sourcPath = public_path('uploads/temp/' . $temImage->name);
                if (!file_exists($sourcPath)) {
                    return response()->json(['status' => false, 'message' => 'Source image not found']);
                }

                // Image Manager
                $manager = new ImageManager(new Driver());

                // Create Small Thumbnail
                $smallDestPath = public_path('uploads/article/samll/' . $filename);
                $image = $manager->read($sourcPath);
                $image->coverDown(450, 300);
                $image->save($smallDestPath);

                // Create Large Thumbnail
                $largeDestPath = public_path('uploads/article/large/' . $filename);
                $image = $manager->read($sourcPath);
                $image->scaleDown(1200);
                $image->save($largeDestPath);

                $article->image = $filename;
                $article->save();
            }
        }

        return response()->json([
            'status' => true,
            'message' => 'Article created successfully',
        ]);
    }

    // This method will update an existing article
    public function update(Request $request, $id)
    {
        $article = Article::find($id);
        if ($article == null) {
            return response()->json([
                'status' => false,
                'message' => 'Article not found',
            ]);
        }

        $request->merge(['slug' => Str::slug($request->slug)]);

        $validator = Validator::make($request->all(), [
            'title' => 'required',
            'slug' => 'required|unique:articles,slug,' . $id . ',id',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors(),
            ]);
        }

        $article->title = $request->title;
        $article->slug = Str::slug($request->slug);
        $article->author = $request->author;
        $article->content = $request->content;
        $article->status = $request->status;
        $article->save();
        if ($request->imageId > 0) {
            $oldImage = $article->image;
            $temImage = TempImage::find($request->imageId);
            if ($temImage != null) {
                $ext = pathinfo($temImage->name, PATHINFO_EXTENSION);
                $filename = strtotime('now') . $article->id . '.' . $ext;

                // Source Path
                $sourcPath = public_path('uploads/temp/' . $temImage->name);
                if (!file_exists($sourcPath)) {
                    return response()->json(['status' => false, 'message' => 'Source image not found']);
                }

                // Image Manager
                $manager = new ImageManager(new Driver());

                // Create Small Thumbnail
                $smallDestPath = public_path('uploads/article/samll/' . $filename);
                $image = $manager->read($sourcPath);
                $image->coverDown(450, 300);
                $image->save($smallDestPath);

                // Create Large Thumbnail
                $largeDestPath = public_path('uploads/article/large/' . $filename);
                $image = $manager->read($sourcPath);
                $image->scaleDown(1200);
                $image->save($largeDestPath);

                $article->image = $filename;
                $article->save();
            }
        }
        if ($oldImage !== '') {
            File::delete(public_path('uploads/article/samll/' . $oldImage));
            File::delete(public_path('uploads/article/large/' . $oldImage));
        }
        return response()->json([
            'status' => true,
            'message' => 'Article update successfully',
        ]);
    }

    // This method will delete an article
    public function destroy($id)
    {
        $article = Article::find($id);

        if ($article == null) {
            return response()->json([
                'status' => false,
                'message' => 'Article not found'
            ]);
        }

        File::delete(public_path('uploads/article/samll/' . $article->image));
        File::delete(public_path('uploads/article/large/' . $article->image));

        $article->delete();
        return response()->json([
            'status' => true,
            'message' => 'Article deleted successfully'
        ]);
    }
}
