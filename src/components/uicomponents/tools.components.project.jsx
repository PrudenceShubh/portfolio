import EditorJS from "@editorjs/editorjs";
import Header from "@editorjs/header";
import List from "@editorjs/list";
import Quote from "@editorjs/quote";
import Code from "@editorjs/code";
import Table from "@editorjs/table";
import ImageTool from "@editorjs/image";
import Embed from "@editorjs/embed";
import LinkTool from "@editorjs/link";
import Marker from "@editorjs/marker";
import InlineCode from "@editorjs/inline-code";
import Checklist from "@editorjs/checklist";
import Warning from "@editorjs/warning";


export const tool = {
 header: {
        class: Header,
        config: {
            placeholder: "Type Heading....",
            levels: [2, 3],
            defaultLevel: 2,
        },
    },
    list: {
        class: List,
        inlineToolbar: true,
    },
    // 3. For simple tools, you can just pass the class
    quote: Quote,
    code: {
        class: Code,
        inlineToolbar: true,
        // 4. 'placeholder' must go inside a 'config' object
        config: {
            placeholder: "Paste your code here",
        },
    },
    table: {
        class: Table,
        inlineToolbar: true,
    },
     

    
    // okay so you have to make the complete backend route for the extra images you are uploading with the projects 


    // image: {
    //   class: ImageTool,
    //   config: {
    //     endpoints: {
    //       byFile: 'http://localhost:8008/uploadFile', // Your backend file uploader endpoint
    //       byUrl: 'http://localhost:8008/fetchUrl', 
    //     }
    //   }
    // },
    embed: Embed,
    link: {
        class: LinkTool,
    },
    marker: Marker,
    inlineCode: InlineCode,
    checklist: Checklist,
    warning: {
        // 6. You were missing the 'class' property here
        class: Warning,
        inlineToolbar: true,
        // 7. 'placeholder' must also go inside 'config'
        config: {
            placeholder: "Warnings",
        },
    }
}